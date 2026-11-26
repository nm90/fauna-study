// Species data for the Belize Flora study app.
//
// Fields:
//   id        unique slug (used in URLs and progress storage)
//   common    primary common name used in Belize
//   aka       other common / local names (Kriol, Spanish, Maya, trade names)
//   sci       scientific name (also used to look up photos)
//   family    botanical family
//   cat       category key (see CATEGORIES)
//   habitats  habitat keys (see HABITATS)
//   origin    "native" | "introduced"
//   idTips    what to look for to recognise it in the field
//   facts     short "did you know" notes
//   wiki      optional Wikipedia article title when it differs from `sci`

export const CATEGORIES = {
  tree: { label: "Trees", emoji: "🌳" },
  palm: { label: "Palms", emoji: "🌴" },
  orchid: { label: "Orchids & Epiphytes", emoji: "🌸" },
  flower: { label: "Flowers & Shrubs", emoji: "🌺" },
  coastal: { label: "Coast & Wetland", emoji: "🌊" },
  useful: { label: "Food & Medicine", emoji: "🍫" },
};

export const HABITATS = {
  forest: "Broadleaf forest",
  savanna: "Pine savanna",
  coast: "Mangrove & coast",
  cayes: "Cayes & beaches",
  wetland: "Rivers & wetlands",
  village: "Farms, yards & villages",
};

export const SPECIES = [
  // ───────────── National symbols & iconic trees ─────────────
  {
    id: "black-orchid",
    common: "Black Orchid",
    aka: ["Clamshell orchid", "Cockleshell orchid"],
    sci: "Prosthechea cochleata",
    family: "Orchidaceae",
    cat: "orchid",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "A dark purple-black, clam-shaped lip held at the top of the flower, with long, twisted, pale yellow-green petals and sepals dangling below like ribbons.",
    facts: [
      "The national flower of Belize.",
      "Unlike most orchids, its lip points upward, so the flower looks upside down.",
      "An epiphyte: it perches on tree branches and can flower for much of the year.",
    ],
  },
  {
    id: "mahogany",
    common: "Mahogany",
    aka: ["Big-leaf mahogany", "Caoba"],
    sci: "Swietenia macrophylla",
    family: "Meliaceae",
    cat: "tree",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "Tall tree with pinnate leaves of paired, glossy, pointed leaflets. Large, upright, pear-shaped woody capsules split into five parts to release winged seeds that spin like helicopters.",
    facts: [
      "The national tree of Belize, shown on the coat of arms above the motto “Sub Umbra Floreo” (Under the shade I flourish).",
      "Mahogany logging drove Belize's colonial economy through the 1800s.",
    ],
  },
  {
    id: "ceiba",
    common: "Ceiba",
    aka: ["Kapok", "Silk-cotton tree", "Yaxche"],
    sci: "Ceiba pentandra",
    family: "Malvaceae",
    cat: "tree",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "A giant emergent tree with a straight, pale grey trunk and huge plank buttresses. Young trunks bristle with thick conical spines. Palmate leaves; pods burst with fluffy cotton-like fibre.",
    facts: [
      "The sacred World Tree of the Maya, linking the underworld, the earth and the heavens.",
      "The fluffy kapok fibre was once used to stuff life jackets and pillows.",
    ],
  },
  {
    id: "logwood",
    common: "Logwood",
    aka: ["Bloodwood", "Palo de tinte"],
    sci: "Haematoxylum campechianum",
    family: "Fabaceae",
    cat: "tree",
    habitats: ["wetland", "forest"],
    origin: "native",
    idTips:
      "Small, crooked tree with a deeply fluted, twisted trunk and thorny branches. Small heart-shaped leaflets and sprays of fragrant yellow flowers.",
    facts: [
      "British Baymen settled the Belize coast in the 1600s to cut logwood for dye — the start of modern Belize.",
      "The heartwood gives haematoxylin, still used today to stain cells for microscopes.",
    ],
  },
  {
    id: "sapodilla",
    common: "Sapodilla",
    aka: ["Chicle tree", "Chicozapote", "Zapote"],
    sci: "Manilkara zapota",
    family: "Sapotaceae",
    cat: "tree",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Dense crown of glossy, elliptical leaves clustered at branch tips. Round brown fruit with a rough, sandy skin. Old trunks often show zig-zag scars from chicle tapping.",
    facts: [
      "Its milky latex, chicle, was the original base of chewing gum; chicleros tapped wild trees across Belize.",
      "The wood is so durable that sapodilla lintels in Maya temples have lasted over a thousand years.",
    ],
  },
  {
    id: "ramon",
    common: "Ramón",
    aka: ["Breadnut", "Maya nut", "Ox"],
    sci: "Brosimum alicastrum",
    family: "Moraceae",
    cat: "tree",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "Tall tree with smooth grey bark that bleeds white latex when cut. Glossy, pointed leaves and small round green-to-orange fruits, each holding one seed.",
    facts: [
      "The seeds are edible and nutritious — roasted, boiled or ground into flour.",
      "Often abundant around Maya ruins, hinting at its importance to the ancient Maya.",
    ],
  },
  {
    id: "gumbo-limbo",
    common: "Gumbo-limbo",
    aka: ["Tourist tree", "Naked Indian", "Chaca"],
    sci: "Bursera simaruba",
    family: "Burseraceae",
    cat: "tree",
    habitats: ["forest", "coast", "village"],
    origin: "native",
    idTips:
      "Unmistakable shiny, copper-red bark that peels in papery flakes — like a sunburned tourist. Pinnate leaves; small dark red fruits.",
    facts: [
      "Traditionally used to soothe the rash from chechem (black poisonwood), which often grows nearby.",
      "Cut branches stuck in the ground take root, so it is used for living fence posts.",
    ],
  },
  {
    id: "chechem",
    common: "Chechem",
    aka: ["Black poisonwood"],
    sci: "Metopium brownei",
    family: "Anacardiaceae",
    cat: "tree",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "Bark with black, tar-like blotches where sap has oozed and dried. Pinnate leaves with 3–7 glossy, rounded leaflets. Don't touch!",
    facts: [
      "The sap causes a severe, blistering rash — it's in the same family as poison ivy and cashew.",
      "Belizean tradition says the cure (gumbo-limbo) always grows near the poison.",
    ],
  },
  {
    id: "caribbean-pine",
    common: "Caribbean Pine",
    aka: ["Honduras pine", "Pino"],
    sci: "Pinus caribaea",
    family: "Pinaceae",
    cat: "tree",
    habitats: ["savanna"],
    origin: "native",
    idTips:
      "Tall, straight pine with long needles mostly in bundles of three, and reddish-brown scaly bark. Grows in open, grassy savanna rather than closed forest.",
    facts: [
      "Dominates the Mountain Pine Ridge and lowland pine savannas; it is adapted to regular ground fires.",
      "A southern pine beetle outbreak around 2000 killed most mature pines in the Mountain Pine Ridge — the forest is still regrowing.",
    ],
  },
  {
    id: "spanish-cedar",
    common: "Spanish Cedar",
    aka: ["Cedar", "Cedro"],
    sci: "Cedrela odorata",
    family: "Meliaceae",
    cat: "tree",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "Tall tree with long pinnate leaves that smell of garlic when crushed. Woody capsules split open into a five-pointed star.",
    facts: [
      "Not a true cedar — it's a mahogany relative with fragrant, insect-repelling wood.",
      "The classic wood for cigar boxes and guitar necks.",
    ],
  },
  {
    id: "santa-maria",
    common: "Santa Maria",
    aka: ["Calaba", "Bari"],
    sci: "Calophyllum brasiliense",
    family: "Calophyllaceae",
    cat: "tree",
    habitats: ["forest", "wetland"],
    origin: "native",
    idTips:
      "Thick, glossy leaves with very fine, close, parallel side veins running straight out from the midrib. Bark exudes yellow latex. Small round green fruits.",
    facts: [
      "One of Belize's most-used hardwoods for boats, houses and furniture.",
      "Tolerates wet soils, so it's common along rivers and in swampy forest.",
    ],
  },
  {
    id: "cecropia",
    common: "Trumpet Tree",
    aka: ["Cecropia", "Guarumo"],
    sci: "Cecropia peltata",
    family: "Urticaceae",
    cat: "tree",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Huge, umbrella-like leaves with deep finger-like lobes, silvery-white underneath. Hollow, segmented trunk like bamboo, with few branches.",
    facts: [
      "One of the first trees to grow in clearings and along roads.",
      "Its hollow stems often house Azteca ants that defend the tree; sloths and toucans feast on its finger-like fruits.",
    ],
  },
  {
    id: "strangler-fig",
    common: "Strangler Fig",
    aka: ["Golden fig", "Matapalo"],
    sci: "Ficus aurea",
    family: "Moraceae",
    cat: "tree",
    habitats: ["forest", "coast"],
    origin: "native",
    idTips:
      "A lattice of thick aerial roots wrapped around another tree's trunk, eventually forming a hollow column. Leathery oval leaves and small round figs along the twigs.",
    facts: [
      "Begins life high in the canopy when a bird drops a seed, then sends roots down to the ground.",
      "Each fig species is pollinated by its own tiny fig wasp.",
    ],
  },
  {
    id: "quamwood",
    common: "Quamwood",
    aka: ["Tower tree", "Brazilian firetree"],
    sci: "Schizolobium parahyba",
    family: "Fabaceae",
    cat: "tree",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "Very tall, straight, pale trunk topped with enormous fern-like (bipinnate) leaves. In the dry season the bare crown is covered in bright yellow flowers.",
    facts: [
      "One of the fastest-growing trees in the tropics — it can grow several metres a year.",
      "Young trees have no branches, just a tuft of giant leaves, like a tree fern.",
    ],
  },
  {
    id: "rosewood",
    common: "Honduras Rosewood",
    aka: ["Rosewood"],
    sci: "Dalbergia stevensonii",
    family: "Fabaceae",
    cat: "tree",
    habitats: ["forest", "wetland"],
    origin: "native",
    idTips:
      "Medium-sized tree with pinnate leaves; the heartwood is heavy, pinkish to purplish-brown with darker bands. Found mainly in southern Belize.",
    facts: [
      "Native almost entirely to the Toledo District and neighbouring Guatemala and Mexico.",
      "Prized for marimba keys; illegal logging led to its listing under CITES in 2013.",
    ],
  },
  {
    id: "guanacaste",
    common: "Guanacaste",
    aka: ["Tubroos", "Elephant-ear tree"],
    sci: "Enterolobium cyclocarpum",
    family: "Fabaceae",
    cat: "tree",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Massive tree with a wide, spreading crown and feathery bipinnate leaves. Dark brown pods curl into a flat circle shaped like a human ear.",
    facts: [
      "Guanacaste National Park near Belmopan is named after a giant specimen growing there.",
      "The light, rot-resistant trunks were carved into dugout canoes (dories).",
    ],
  },
  {
    id: "mayflower",
    common: "Mayflower",
    aka: ["Pink poui", "Rosy trumpet tree", "Maculís"],
    sci: "Tabebuia rosea",
    family: "Bignoniaceae",
    cat: "tree",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Palmately compound leaves with five leaflets. In the dry season the leafless crown erupts in masses of pink-lavender trumpet flowers.",
    facts: [
      "Named for its spectacular bloom late in the dry season.",
      "The seeds are papery and winged, carried away on the wind.",
    ],
  },
  {
    id: "zericote",
    common: "Zericote",
    aka: ["Ziricote", "Siricote"],
    sci: "Cordia dodecandra",
    family: "Boraginaceae",
    cat: "tree",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Rough, sandpapery leaves and clusters of bright orange, funnel-shaped flowers. Heartwood is dark brown-black with intricate spidery lines.",
    facts: [
      "Belizean carvers turn its strikingly patterned wood into bowls and sculptures.",
      "The rough leaves were traditionally used like sandpaper.",
    ],
  },
  {
    id: "bullet-tree",
    common: "Bullet Tree",
    aka: ["Black olive", "Pukte"],
    sci: "Terminalia buceras",
    family: "Combretaceae",
    cat: "tree",
    habitats: ["wetland", "coast"],
    origin: "native",
    idTips:
      "Branches grow in flat, tiered, zig-zag layers. Small leaves clustered at the twig tips; twigs sometimes spiny.",
    facts: [
      "The wood is extremely hard and heavy — used for posts, bridges and railway sleepers.",
      "The village of Bullet Tree Falls in Cayo is named after it.",
    ],
  },
  {
    id: "negrito",
    common: "Negrito",
    aka: ["Paradise tree", "Dysentery bark"],
    sci: "Simarouba glauca",
    family: "Simaroubaceae",
    cat: "tree",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Pinnate leaves of glossy dark-green, rounded leaflets that are pale underneath. Small yellowish flowers and purple-black olive-like fruits.",
    facts: [
      "The bitter bark is a well-known Belizean bush remedy for dysentery and stomach upsets.",
      "Its seeds are rich in oil and are being studied as a source of biofuel.",
    ],
  },
  {
    id: "provision-tree",
    common: "Provision Tree",
    aka: ["Money tree", "Guinea chestnut", "Zapote bobo"],
    sci: "Pachira aquatica",
    family: "Malvaceae",
    cat: "tree",
    habitats: ["wetland"],
    origin: "native",
    idTips:
      "Palmately compound leaves like a hand. Spectacular flowers with hundreds of long cream-and-red stamens like a shaving brush. Large brown woody pods. Grows along rivers.",
    facts: [
      "The seeds are edible roasted and taste a little like peanuts.",
      "Sold worldwide as the braided “money tree” houseplant.",
    ],
  },
  {
    id: "bullhorn-acacia",
    common: "Bullhorn Acacia",
    aka: ["Cockspur", "Bullhorn wattle"],
    sci: "Vachellia cornigera",
    family: "Fabaceae",
    cat: "flower",
    habitats: ["savanna", "village"],
    origin: "native",
    idTips:
      "Shrub with pairs of swollen, hollow thorns shaped like a bull's horns, and fern-like leaves. Look for ants patrolling the branches.",
    facts: [
      "Aggressive Pseudomyrmex ants live inside the thorns, feed on the plant's nectar and protein-rich leaf tips, and sting anything that touches it.",
      "A textbook example of mutualism between a plant and an animal.",
    ],
  },
  {
    id: "flamboyant",
    common: "Flamboyant",
    aka: ["Flame tree", "Royal poinciana"],
    sci: "Delonix regia",
    family: "Fabaceae",
    cat: "tree",
    habitats: ["village"],
    origin: "introduced",
    idTips:
      "Wide, umbrella-shaped crown with feathery bipinnate leaves. Covered in brilliant scarlet-orange flowers early in the rainy season; long, flat, dark woody pods.",
    facts: [
      "Native to Madagascar, but now a beloved shade tree in Belizean towns.",
      "The long dried pods make a rattle when shaken.",
    ],
  },

  // ───────────── Palms ─────────────
  {
    id: "cohune",
    common: "Cohune Palm",
    aka: ["Corozo"],
    sci: "Attalea cohune",
    family: "Arecaceae",
    cat: "palm",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Huge feather-shaped fronds up to 10 m long rising almost straight up like a giant shuttlecock. Heavy hanging bunches of hard, egg-sized nuts.",
    facts: [
      "Farmers read “cohune ridges” as a sign of deep, fertile soil.",
      "The nuts are cracked for cooking oil and the fronds are used for thatch.",
    ],
  },
  {
    id: "bay-leaf-palm",
    common: "Bay Leaf Palm",
    aka: ["Botan", "Guano palm"],
    sci: "Sabal mauritiiformis",
    family: "Arecaceae",
    cat: "palm",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Tall, slender trunk crowned with large, round fan leaves deeply split into many segments, silvery underneath.",
    facts: [
      "The preferred thatch for traditional Maya and Belizean houses; a good bay-leaf roof can last a decade or more.",
      "Harvesters traditionally cut leaves around the waning moon, believing they last longer.",
    ],
  },
  {
    id: "give-and-take",
    common: "Give-and-Take Palm",
    aka: ["Escoba", "Broom palm"],
    sci: "Cryosophila stauracantha",
    family: "Arecaceae",
    cat: "palm",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "Slender fan palm whose trunk is covered with stiff, branched root-spines. Leaves are bright green above and chalky white beneath.",
    facts: [
      "Its name says it all: the spines “give” you a cut, and the soft white fuzz on the leaves “takes” it away by stopping the bleeding.",
      "Young leaves are bound into brooms.",
    ],
  },
  {
    id: "xate",
    common: "Xate",
    aka: ["Parlour palm", "Shate"],
    sci: "Chamaedorea elegans",
    family: "Arecaceae",
    cat: "palm",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "Small understory palm, usually under 2 m, with a slender green ringed stem and a few arching feather leaves. Tiny orange-yellow flower sprays and black berries.",
    facts: [
      "Xate leaves are harvested for florists worldwide; illegal harvesting in the Chiquibul forest is a major conservation issue.",
      "One of the world's most popular houseplants, the parlour palm.",
    ],
  },
  {
    id: "pacaya",
    common: "Pacaya",
    aka: ["Tepejilote"],
    sci: "Chamaedorea tepejilote",
    family: "Arecaceae",
    cat: "palm",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Slender, single-stemmed understory palm with a green, bamboo-like ringed trunk and feather leaves. Flower clusters emerge wrapped in a sheath, like a corn cob.",
    facts: [
      "The young, unopened flower clusters are cooked and eaten — a popular food in southern Belize and Guatemala.",
    ],
  },
  {
    id: "coconut",
    common: "Coconut Palm",
    aka: ["Coconut"],
    sci: "Cocos nucifera",
    family: "Arecaceae",
    cat: "palm",
    habitats: ["cayes", "coast", "village"],
    origin: "introduced",
    idTips:
      "Tall, slender, often leaning grey trunk with ring scars, topped with long feather fronds and clusters of large green or brown nuts.",
    facts: [
      "Coconut milk is what makes Belizean rice and beans so rich.",
      "The nuts float and can drift across oceans and still sprout.",
    ],
  },
  {
    id: "paurotis",
    common: "Palmetto",
    aka: ["Paurotis palm", "Everglades palm", "Tasiste"],
    sci: "Acoelorrhaphe wrightii",
    family: "Arecaceae",
    cat: "palm",
    habitats: ["savanna", "wetland"],
    origin: "native",
    idTips:
      "Grows in dense clumps of many thin trunks. Fan leaves on stalks lined with sharp, saw-like teeth. Orange to black berries.",
    facts: [
      "Forms thickets in seasonally flooded savannas, like those around Crooked Tree.",
      "Its thin, straight stems are used for fences and walls.",
    ],
  },
  {
    id: "chit-palm",
    common: "Chit Palm",
    aka: ["Florida thatch palm", "Chit"],
    sci: "Thrinax radiata",
    family: "Arecaceae",
    cat: "palm",
    habitats: ["cayes", "coast"],
    origin: "native",
    idTips:
      "Slender, single trunk with round, flat fan leaves; leaf stalks have no spines. Small white berries. Very salt-tolerant — grows right behind the beach.",
    facts: [
      "Its tough, straight trunks are used for building and for fish traps.",
      "Leaves are used for thatch and weaving.",
    ],
  },
  {
    id: "pokenoboy",
    common: "Pokenoboy",
    aka: ["Spiny palm", "Huiscoyol"],
    sci: "Bactris major",
    family: "Arecaceae",
    cat: "palm",
    habitats: ["wetland", "savanna"],
    origin: "native",
    idTips:
      "Clumping palm whose stems and leaves are armed with long, black, needle-like spines. Clusters of purple-black, grape-sized fruits.",
    facts: [
      "Forms impenetrable thickets in swampy areas — tough going for anyone on foot.",
      "The sweet-sour fruits are edible.",
    ],
  },

  // ───────────── Orchids & epiphytes ─────────────
  {
    id: "lady-of-the-night",
    common: "Lady of the Night",
    aka: ["Brassavola"],
    sci: "Brassavola nodosa",
    family: "Orchidaceae",
    cat: "orchid",
    habitats: ["coast", "forest"],
    origin: "native",
    idTips:
      "Thick, pencil-like succulent leaves. Pale greenish petals around a broad, white, heart-shaped lip.",
    facts: [
      "Strongly fragrant only at night, to attract the moths that pollinate it.",
      "Tough enough to grow on mangroves and coastal trees in full sun.",
    ],
  },
  {
    id: "vanilla",
    common: "Vanilla",
    aka: ["Vanilla orchid"],
    sci: "Vanilla planifolia",
    family: "Orchidaceae",
    cat: "orchid",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "A climbing vine with thick, fleshy, oval leaves along a green stem. Waxy greenish-yellow flowers, then long green bean-like pods.",
    facts: [
      "The only orchid grown as a major food crop — the vanilla flavour comes from cured pods.",
      "Native to Mesoamerica; the Totonac and Aztecs used it to flavour chocolate.",
    ],
  },
  {
    id: "tank-bromeliad",
    common: "Tank Bromeliad",
    aka: ["Pinuela", "Wild pine"],
    sci: "Aechmea bracteata",
    family: "Bromeliaceae",
    cat: "orchid",
    habitats: ["forest", "coast"],
    origin: "native",
    idTips:
      "A big vase-shaped rosette of stiff, spiny-edged leaves perched on branches. A tall spike of bright red bracts with small yellow flowers.",
    facts: [
      "The central “tank” holds water, creating a mini-ecosystem for frogs, insects and even crabs.",
      "Bromeliads are relatives of the pineapple.",
    ],
  },

  // ───────────── Flowers & shrubs ─────────────
  {
    id: "heliconia",
    common: "Heliconia",
    aka: ["Wild plantain", "Lobster claw"],
    sci: "Heliconia latispatha",
    family: "Heliconiaceae",
    cat: "flower",
    habitats: ["forest", "wetland"],
    origin: "native",
    idTips:
      "Banana-like leaves on long stalks. Upright spikes of boat-shaped, red-orange to yellow bracts arranged in a spiral.",
    facts: [
      "Hummingbirds are its main pollinators — their curved bills fit the tubular flowers.",
      "Rainwater collects inside the bracts, sheltering tiny insects.",
    ],
  },
  {
    id: "hot-lips",
    common: "Hot Lips",
    aka: ["Hooker's lips", "Labios de mujer"],
    sci: "Palicourea elata",
    family: "Rubiaceae",
    cat: "flower",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "Understory shrub with two glossy, bright red, lip-shaped bracts around a cluster of tiny white flowers. Followed by blue-black berries.",
    facts: [
      "The “lips” are modified leaves (bracts) that lure hummingbirds and butterflies.",
      "A favourite photo stop on rainforest trails.",
    ],
  },
  {
    id: "firebush",
    common: "Firebush",
    aka: ["Polly red head", "Scarlet bush", "Coralillo"],
    sci: "Hamelia patens",
    family: "Rubiaceae",
    cat: "flower",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Shrub with leaves in whorls of three, often red-tinged veins. Clusters of slim, tubular orange-red flowers and small dark berries.",
    facts: [
      "A classic Belizean bush medicine for cuts, rashes and skin problems.",
      "A magnet for hummingbirds and butterflies in gardens.",
    ],
  },
  {
    id: "sensitive-plant",
    common: "Sensitive Plant",
    aka: ["Shame-weed", "Touch-me-not", "Dormidera"],
    sci: "Mimosa pudica",
    family: "Fabaceae",
    cat: "flower",
    habitats: ["village", "savanna"],
    origin: "native",
    idTips:
      "Low, prickly plant with feathery leaves that fold up instantly when touched. Fluffy pink pom-pom flowers.",
    facts: [
      "The leaves fold in seconds by shifting water pressure in special cells at their base.",
      "They also close up at night.",
    ],
  },
  {
    id: "passion-flower",
    common: "Stinking Passionflower",
    aka: ["Wild passionflower", "Love-in-a-mist"],
    sci: "Passiflora foetida",
    family: "Passifloraceae",
    cat: "flower",
    habitats: ["village", "savanna"],
    origin: "native",
    idTips:
      "Hairy climbing vine with three-lobed leaves and coiling tendrils. White-to-lavender flower and small round fruit, both wrapped in a lacy, feathery cage of bracts.",
    facts: [
      "The sticky, lacy bracts trap small insects — possibly helping protect the flower.",
      "The ripe orange fruit is edible; the leaves smell unpleasant when crushed.",
    ],
  },
  {
    id: "monstera",
    common: "Monstera",
    aka: ["Swiss cheese plant", "Ceriman"],
    sci: "Monstera deliciosa",
    family: "Araceae",
    cat: "flower",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "Climbing vine with huge, glossy, heart-shaped leaves full of holes and deep splits. Long aerial roots dangle from the stem.",
    facts: [
      "The ripe fruit tastes like pineapple and banana — but unripe fruit stings the mouth.",
      "The holes may help leaves withstand wind and let light reach lower leaves.",
    ],
  },
  {
    id: "jippi-jappa",
    common: "Jippi Jappa",
    aka: ["Panama hat plant", "Toquilla"],
    sci: "Carludovica palmata",
    family: "Cyclanthaceae",
    cat: "flower",
    habitats: ["forest", "wetland"],
    origin: "native",
    idTips:
      "Looks like a stemless palm: pleated, fan-shaped leaves split into four sections, on long stalks rising from the ground.",
    facts: [
      "Not a true palm. Its young leaves are split into fine strips to weave Panama hats and baskets.",
    ],
  },

  // ───────────── Coast & wetland ─────────────
  {
    id: "red-mangrove",
    common: "Red Mangrove",
    aka: ["Mangle rojo"],
    sci: "Rhizophora mangle",
    family: "Rhizophoraceae",
    cat: "coastal",
    habitats: ["coast", "cayes"],
    origin: "native",
    idTips:
      "Arching prop roots that make the tree look like it's walking on water. Long, pencil-shaped seedlings (propagules) dangle from the branches.",
    facts: [
      "Mangroves shield Belize's coast from storms and are nurseries for reef fish.",
      "Its propagules can float for months before rooting on a new shore.",
    ],
  },
  {
    id: "black-mangrove",
    common: "Black Mangrove",
    aka: ["Mangle negro"],
    sci: "Avicennia germinans",
    family: "Acanthaceae",
    cat: "coastal",
    habitats: ["coast", "cayes"],
    origin: "native",
    idTips:
      "Mud around the tree bristles with pencil-like breathing roots (pneumatophores) poking up. Leaves are often crusted with salt crystals underneath.",
    facts: [
      "It gets rid of excess salt by sweating it out through its leaves.",
      "Usually grows just behind the red mangroves, on slightly higher ground.",
    ],
  },
  {
    id: "white-mangrove",
    common: "White Mangrove",
    aka: ["Mangle blanco"],
    sci: "Laguncularia racemosa",
    family: "Combretaceae",
    cat: "coastal",
    habitats: ["coast", "cayes"],
    origin: "native",
    idTips:
      "Rounded, oval leaves, often notched at the tip, with two tiny bumps (glands) on the leaf stalk. No prop roots.",
    facts: [
      "Grows furthest inland of Belize's three main mangroves.",
      "The leaf-stalk glands produce sugar and salt.",
    ],
  },
  {
    id: "buttonwood",
    common: "Buttonwood",
    aka: ["Button mangrove", "Botoncillo"],
    sci: "Conocarpus erectus",
    family: "Combretaceae",
    cat: "coastal",
    habitats: ["coast", "cayes"],
    origin: "native",
    idTips:
      "Shrub or small tree with pointed leaves and round, button-like clusters of tiny flowers that turn into brown cone-like fruits.",
    facts: [
      "Buttonwood Bay in Belize City takes its name from it.",
      "Its dense wood makes excellent charcoal.",
    ],
  },
  {
    id: "sea-grape",
    common: "Sea Grape",
    aka: ["Uva de mar"],
    sci: "Coccoloba uvifera",
    family: "Polygonaceae",
    cat: "coastal",
    habitats: ["cayes", "coast"],
    origin: "native",
    idTips:
      "Large, round, leathery leaves with red veins, growing right on the beach. Hanging, grape-like bunches of purple fruit.",
    facts: [
      "The fruit is edible and made into jelly and wine.",
      "Its roots help hold beach sand in place.",
    ],
  },
  {
    id: "tropical-almond",
    common: "Tropical Almond",
    aka: ["Almond tree", "Indian almond"],
    sci: "Terminalia catappa",
    family: "Combretaceae",
    cat: "coastal",
    habitats: ["cayes", "coast", "village"],
    origin: "introduced",
    idTips:
      "Branches spread in flat, horizontal tiers like a pagoda. Large, broad leaves turn red before falling. Almond-shaped green-to-red fruits.",
    facts: [
      "A common shade tree on beaches and cayes, introduced from Asia.",
      "Kids crack the fruit open for the small edible nut inside.",
    ],
  },
  {
    id: "turtle-grass",
    common: "Turtle Grass",
    aka: ["Seagrass"],
    sci: "Thalassia testudinum",
    family: "Hydrocharitaceae",
    cat: "coastal",
    habitats: ["cayes", "coast"],
    origin: "native",
    idTips:
      "Underwater meadows of flat, ribbon-like green blades about 1 cm wide, in shallow, sandy lagoons behind the reef.",
    facts: [
      "It's a true flowering plant, not a seaweed.",
      "Food for green turtles and manatees — Belize has the largest population of Antillean manatees.",
    ],
  },
  {
    id: "water-lily",
    common: "White Water Lily",
    aka: ["Nab"],
    sci: "Nymphaea ampla",
    family: "Nymphaeaceae",
    cat: "coastal",
    habitats: ["wetland"],
    origin: "native",
    idTips:
      "Round floating leaves with toothed edges, purplish underneath. Star-shaped white flowers with yellow centres float on lagoons.",
    facts: [
      "A powerful symbol in Maya art, linked to water, the underworld and kingship.",
    ],
  },

  // ───────────── Food & medicine ─────────────
  {
    id: "cacao",
    common: "Cacao",
    aka: ["Cocoa", "Kakaw"],
    sci: "Theobroma cacao",
    family: "Malvaceae",
    cat: "useful",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Small understory tree whose tiny flowers and ridged, football-shaped pods grow straight out of the trunk and branches. New leaves flush red-pink.",
    facts: [
      "“Theobroma” means “food of the gods”. The Maya drank cacao as a frothy, spiced beverage.",
      "Maya farmers in Toledo grow cacao for Belize's renowned chocolate makers.",
    ],
  },
  {
    id: "allspice",
    common: "Allspice",
    aka: ["Pimento", "Pimienta gorda"],
    sci: "Pimenta dioica",
    family: "Myrtaceae",
    cat: "useful",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Small tree with smooth, pale bark that peels in patches. Leathery leaves smell strongly of cloves when crushed. Small dark berries.",
    facts: [
      "The dried berries taste like a mix of clove, cinnamon and nutmeg — hence “allspice”.",
    ],
  },
  {
    id: "copal",
    common: "Copal",
    aka: ["Pom"],
    sci: "Protium copal",
    family: "Burseraceae",
    cat: "useful",
    habitats: ["forest"],
    origin: "native",
    idTips:
      "Forest tree with pinnate leaves; wounded bark oozes a sticky, aromatic, whitish resin.",
    facts: [
      "Its resin has been burned as incense in Maya ceremonies for thousands of years.",
    ],
  },
  {
    id: "calabash",
    common: "Calabash",
    aka: ["Jícaro", "Wari"],
    sci: "Crescentia cujete",
    family: "Bignoniaceae",
    cat: "useful",
    habitats: ["village", "savanna"],
    origin: "native",
    idTips:
      "Small tree with clusters of narrow leaves and large, round, hard green fruits growing directly from the trunk and branches.",
    facts: [
      "Dried shells become bowls, cups, spoons and maracas.",
      "The flowers open at night and are pollinated by bats.",
    ],
  },
  {
    id: "annatto",
    common: "Annatto",
    aka: ["Achiote", "Recado"],
    sci: "Bixa orellana",
    family: "Bixaceae",
    cat: "useful",
    habitats: ["village"],
    origin: "native",
    idTips:
      "Shrub with heart-shaped leaves and pink flowers, followed by hairy, spiny red-brown pods packed with bright red seeds.",
    facts: [
      "The seeds are ground into red recado — the colour and flavour behind Belizean stew chicken and tamales.",
      "Also used as a natural body paint and fabric dye.",
    ],
  },
  {
    id: "craboo",
    common: "Craboo",
    aka: ["Nance", "Nanche"],
    sci: "Byrsonima crassifolia",
    family: "Malpighiaceae",
    cat: "useful",
    habitats: ["savanna", "village"],
    origin: "native",
    idTips:
      "Small, gnarled savanna tree with yellow flowers that turn orange-red, and small round yellow fruits with a strong, cheesy smell.",
    facts: [
      "Belizeans make craboo into wine, ice cream and sweet preserves.",
    ],
  },
  {
    id: "cashew",
    common: "Cashew",
    aka: ["Cashew apple", "Marañón"],
    sci: "Anacardium occidentale",
    family: "Anacardiaceae",
    cat: "useful",
    habitats: ["village", "savanna"],
    origin: "introduced",
    idTips:
      "Spreading tree with leathery, rounded leaves. The kidney-shaped nut hangs beneath a swollen, red or yellow “cashew apple”.",
    facts: [
      "Crooked Tree village celebrates with a Cashew Festival every May.",
      "The raw shell holds a caustic oil, so nuts must be roasted before eating.",
    ],
  },
  {
    id: "avocado",
    common: "Avocado",
    aka: ["Pear"],
    sci: "Persea americana",
    family: "Lauraceae",
    cat: "useful",
    habitats: ["village"],
    origin: "native",
    idTips:
      "Evergreen tree with glossy, elliptical leaves and green to purple-black, pear-shaped fruit with one big seed.",
    facts: ["In Belizean Kriol an avocado is simply called a “pear”."],
  },
  {
    id: "papaya",
    common: "Papaya",
    aka: ["Pawpaw"],
    sci: "Carica papaya",
    family: "Caricaceae",
    cat: "useful",
    habitats: ["village"],
    origin: "native",
    idTips:
      "Single, unbranched, soft trunk topped with a crown of large, deeply lobed leaves on long stalks. Fruits cluster on the trunk just below the leaves.",
    facts: [
      "Papaya is one of Belize's agricultural exports.",
      "Its enzyme, papain, is used as a meat tenderiser.",
    ],
  },
  {
    id: "mamey",
    common: "Mamey Sapote",
    aka: ["Mamey", "Zapote"],
    sci: "Pouteria sapota",
    family: "Sapotaceae",
    cat: "useful",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Large tree with long leaves clustered at branch tips. Football-shaped fruit with rough brown skin, salmon-red flesh and one large glossy seed.",
    facts: ["Its sweet flesh is a favourite for milkshakes and ice cream."],
  },
  {
    id: "chaya",
    common: "Chaya",
    aka: ["Tree spinach"],
    sci: "Cnidoscolus aconitifolius",
    family: "Euphorbiaceae",
    cat: "useful",
    habitats: ["village"],
    origin: "native",
    idTips:
      "Fast-growing shrub with large, maple-like lobed leaves, milky sap and clusters of small white flowers.",
    facts: [
      "Very nutritious, but the leaves must be cooked to break down toxic compounds.",
      "A staple of Maya cooking — try it scrambled with eggs.",
    ],
  },
  {
    id: "jointwood",
    common: "Jointwood",
    aka: ["Hoja santa", "Root beer plant"],
    sci: "Piper auritum",
    family: "Piperaceae",
    cat: "useful",
    habitats: ["forest", "village"],
    origin: "native",
    idTips:
      "Large, soft, heart-shaped leaves on jointed stems, with drooping white finger-like flower spikes. Crushed leaves smell like anise or root beer.",
    facts: [
      "The big fragrant leaves are used to wrap tamales and fish for cooking.",
      "Used in Maya bush medicine.",
    ],
  },
];

export const byId = Object.fromEntries(SPECIES.map((s) => [s.id, s]));
