// Photo and description lookup.
// Photos come from Wikipedia (lead image + summary) and iNaturalist (extra,
// community photos with per-photo credits). Results are cached in
// localStorage so each species is only fetched once a month.

const CACHE_KEY = "belize-flora:media:v1";
const TTL = 30 * 24 * 60 * 60 * 1000;
const WIKI = "https://en.wikipedia.org/api/rest_v1/page/summary/";
const INAT = "https://api.inaturalist.org/v1/taxa";

let cache = {};
try {
  cache = JSON.parse(localStorage.getItem(CACHE_KEY)) || {};
} catch {
  cache = {};
}
let saveTimer;
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch {
      /* quota exceeded: keep in-memory cache only */
    }
  }, 300);
}

function cached(id, source) {
  const entry = cache[id]?.[source];
  if (entry && Date.now() - entry.t < TTL) return entry;
  return null;
}
function store(id, source, data) {
  cache[id] = cache[id] || {};
  cache[id][source] = { ...data, t: Date.now() };
  persist();
  return cache[id][source];
}

// Tiny concurrency-limited queue so we stay polite to public APIs.
function queue(concurrency, gapMs = 0) {
  let active = 0;
  const waiting = [];
  const next = () => {
    if (active >= concurrency || !waiting.length) return;
    active++;
    const { fn, resolve, reject } = waiting.shift();
    fn()
      .then(resolve, reject)
      .finally(() => setTimeout(() => { active--; next(); }, gapMs));
  };
  return (fn) => new Promise((resolve, reject) => { waiting.push({ fn, resolve, reject }); next(); });
}
const wikiQueue = queue(4);
const inatQueue = queue(1, 700);

const inflight = new Map();
function once(key, fn) {
  if (!inflight.has(key)) inflight.set(key, fn().finally(() => inflight.delete(key)));
  return inflight.get(key);
}

class NotFound extends Error {}

async function getJSON(url) {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (res.status === 404) throw new NotFound(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

function sizedWikiImage(data, width = 800) {
  const orig = data.originalimage;
  if (orig && orig.width <= width * 1.25) return orig.source;
  const thumb = data.thumbnail?.source;
  if (!thumb) return orig?.source || null;
  // Wikimedia thumbnail URLs contain "/NNNpx-"; ask for the size we want.
  return /\/\d+px-/.test(thumb) ? thumb.replace(/\/\d+px-/, `/${width}px-`) : thumb;
}

/** Wikipedia summary: { title, extract, url, image, thumb } or { missing: true }. */
export function wiki(sp) {
  const hit = cached(sp.id, "wiki");
  if (hit) return Promise.resolve(hit);
  return once(`wiki:${sp.id}`, () =>
    wikiQueue(async () => {
      const title = encodeURIComponent((sp.wiki || sp.sci).replace(/ /g, "_"));
      try {
        const d = await getJSON(WIKI + title);
        return store(sp.id, "wiki", {
          title: d.title,
          extract: d.extract || "",
          url: d.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${title}`,
          image: sizedWikiImage(d, 800),
          thumb: sizedWikiImage(d, 400),
        });
      } catch (e) {
        if (e instanceof NotFound) return store(sp.id, "wiki", { missing: true });
        throw e;
      }
    })
  );
}

function inatSize(url, size) {
  return url ? url.replace(/\/(square|small|medium|large|original)\./, `/${size}.`) : url;
}

/** iNaturalist photos: { url, photos: [{ src, thumb, credit }] } or { missing: true }. */
export function inat(sp) {
  const hit = cached(sp.id, "inat");
  if (hit) return Promise.resolve(hit);
  return once(`inat:${sp.id}`, () =>
    inatQueue(async () => {
      const q = encodeURIComponent(sp.sci);
      const search = await getJSON(`${INAT}?q=${q}&per_page=10&is_active=true`);
      const want = sp.sci.toLowerCase();
      const taxon =
        search.results.find((t) => t.name?.toLowerCase() === want) ||
        search.results.find((t) => t.rank === "species");
      if (!taxon) return store(sp.id, "inat", { missing: true });
      const detail = await getJSON(`${INAT}/${taxon.id}`);
      const t = detail.results?.[0] || taxon;
      const photos = (t.taxon_photos || [])
        .map((tp) => tp.photo)
        .filter((p) => p?.medium_url || p?.url)
        .slice(0, 8)
        .map((p) => ({
          src: inatSize(p.medium_url || p.url, "large"),
          thumb: inatSize(p.medium_url || p.url, "medium"),
          credit: p.attribution || "iNaturalist contributor",
        }));
      if (!photos.length && t.default_photo) {
        const p = t.default_photo;
        photos.push({
          src: inatSize(p.medium_url, "large"),
          thumb: inatSize(p.medium_url, "medium"),
          credit: p.attribution || "iNaturalist contributor",
        });
      }
      return store(sp.id, "inat", {
        url: `https://www.inaturalist.org/taxa/${t.id}`,
        photos,
      });
    })
  );
}

/**
 * Best single photo for a species: the Wikipedia lead image, falling back to
 * iNaturalist. Resolves to { src, thumb, credit, link } or null.
 */
export async function primaryPhoto(sp) {
  try {
    const w = await wiki(sp);
    if (!w.missing && w.image) {
      return { src: w.image, thumb: w.thumb, credit: "Wikipedia", link: w.url };
    }
  } catch {
    /* try iNaturalist instead */
  }
  try {
    const n = await inat(sp);
    if (!n.missing && n.photos.length) return { ...n.photos[0], link: n.url };
  } catch {
    /* offline */
  }
  return null;
}

/** All known photos (Wikipedia first, then iNaturalist). */
export async function allPhotos(sp) {
  const [w, n] = await Promise.allSettled([wiki(sp), inat(sp)]);
  const list = [];
  if (w.status === "fulfilled" && !w.value.missing && w.value.image) {
    list.push({ src: w.value.image, thumb: w.value.thumb, credit: "Wikipedia", link: w.value.url });
  }
  if (n.status === "fulfilled" && !n.value.missing) {
    for (const p of n.value.photos) list.push({ ...p, link: n.value.url });
  }
  return list;
}

/** A random photo, using any cached iNaturalist photos for variety. */
export async function randomPhoto(sp) {
  const n = cached(sp.id, "inat");
  const w = cached(sp.id, "wiki");
  const pool = [];
  if (w && !w.missing && w.image) pool.push({ src: w.image, thumb: w.thumb, credit: "Wikipedia", link: w.url });
  if (n && !n.missing) for (const p of n.photos.slice(0, 5)) pool.push({ ...p, link: n.url });
  if (pool.length) return pool[Math.floor(Math.random() * pool.length)];
  return primaryPhoto(sp);
}

/** Warm the cache for a set of species in the background. */
export function prefetch(list, { photos = false } = {}) {
  for (const sp of list) {
    wiki(sp).catch(() => {});
    if (photos) inat(sp).catch(() => {});
  }
}

export function clearCache() {
  cache = {};
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch {
    /* ignore */
  }
}
