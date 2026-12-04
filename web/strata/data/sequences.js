/* Strata: the morph sequences. Each stage is a drawing (rig parameters), an age, facts, and a real photo key (see photos.js).
   ma = millions of years ago. Ages and measurements are rounded textbook values. */
window.SEQUENCES = [
{
  id: "skulls", title: "Human skulls", short: "Skulls", rig: "skull",
  intro: "Seven million years of human relatives, drawn to the same scale from the side. Watch the braincase swell, the face pull back under it, the brow ridge shrink and a chin appear.",
  note: "This is not a single straight line of grandparents. Human evolution branched like a bush, and several of these species may be side branches. They show the steps in order, roughly.",
  stages: [
    { key: "sahel", name: "Sahelanthropus tchadensis", nick: "\"Toumaï\"", ma: 7, brain: "about 360 cc", where: "Chad", photo: "sahel",
      p: { vault: 58, vlen: 92, forehead: 0, brow: 1, prog: .55, faceH: 92, jaw: 60, chin: 0, canine: .35, bun: 0, crest: .2, molar: .6 },
      facts: ["One of the oldest possible members of the human branch, from soon after we split from chimpanzees.", "Its skull hole for the spinal cord sits fairly far forward, a hint it may have walked upright.", "Huge brow ridge, chimp-sized brain."] },
    { key: "ardi", name: "Ardipithecus ramidus", nick: "\"Ardi\"", ma: 4.4, brain: "about 320 cc", where: "Ethiopia", photo: "ardi",
      p: { vault: 56, vlen: 90, forehead: .05, brow: .75, prog: .75, faceH: 86, jaw: 60, chin: 0, canine: .3, bun: 0, crest: 0, molar: .5 },
      facts: ["Walked upright on the ground but still had a grasping big toe for climbing trees.", "Smaller canine teeth than chimps, a trait shared with later human relatives.", "Known from a remarkably complete female skeleton."] },
    { key: "lucy", name: "Australopithecus afarensis", nick: "\"Lucy's species\"", ma: 3.2, brain: "about 450 cc", where: "Ethiopia, Tanzania", photo: "lucy",
      p: { vault: 64, vlen: 96, forehead: .1, brow: .7, prog: .9, faceH: 96, jaw: 70, chin: 0, canine: .25, bun: 0, crest: .15, molar: .8 },
      facts: ["Fully upright walker: the 3.6-million-year-old Laetoli footprints were probably made by this species.", "Still an ape-sized brain and a long, jutting face.", "Lived for nearly a million years, longer than our species has existed."] },
    { key: "africanus", name: "Australopithecus africanus", nick: "\"Mrs. Ples\"", ma: 2.5, brain: "about 460 cc", where: "South Africa", photo: "africanus",
      p: { vault: 70, vlen: 98, forehead: .2, brow: .5, prog: .75, faceH: 90, jaw: 66, chin: 0, canine: .2, bun: 0, crest: 0, molar: .8 },
      facts: ["The first australopith ever found, the Taung Child, was this species (1924).", "A rounder braincase and smaller brow than A. afarensis.", "Big back teeth for grinding tough plant foods."] },
    { key: "habilis", name: "Homo habilis", nick: "\"Handy man\"", ma: 2.0, brain: "about 610 cc", where: "Kenya, Tanzania", photo: "habilis",
      p: { vault: 82, vlen: 102, forehead: .3, brow: .45, prog: .5, faceH: 80, jaw: 58, chin: 0, canine: .15, bun: 0, crest: 0, molar: .5 },
      facts: ["One of the earliest members of our own genus, Homo.", "Found alongside simple stone tools (Oldowan choppers and flakes).", "Bigger brain, smaller face and teeth than the australopiths."] },
    { key: "erectus", name: "Homo erectus", nick: "\"Upright man\"", ma: 1.5, brain: "about 900 cc", where: "Africa, Asia, Europe", photo: "erectus",
      p: { vault: 86, vlen: 124, forehead: .25, brow: .85, prog: .35, faceH: 78, jaw: 60, chin: 0, canine: .1, bun: .35, crest: 0, molar: .35 },
      facts: ["The first human relative to spread out of Africa, reaching Java and China.", "Long, low braincase with a thick, shelf-like brow ridge.", "Made hand axes and probably controlled fire. Body proportions much like ours."] },
    { key: "heidel", name: "Homo heidelbergensis", nick: "", ma: 0.6, brain: "about 1,250 cc", where: "Africa, Europe", photo: "heidel",
      p: { vault: 102, vlen: 128, forehead: .4, brow: .8, prog: .3, faceH: 80, jaw: 60, chin: .05, canine: .1, bun: .25, crest: 0, molar: .3 },
      facts: ["Possibly the last common ancestor of Neanderthals and modern humans.", "Brain nearly as large as ours, but still a big brow ridge.", "Hunted large animals with wooden spears (the Schöningen spears are about 300,000 years old)."] },
    { key: "neand", name: "Homo neanderthalensis", nick: "Neanderthal", ma: 0.06, brain: "about 1,450 cc", where: "Europe, western Asia", photo: "neand", side: true,
      p: { vault: 108, vlen: 140, forehead: .35, brow: .75, prog: .4, faceH: 86, jaw: 62, chin: .05, canine: .1, bun: 1, crest: 0, molar: .3 },
      facts: ["A cousin, not an ancestor: Neanderthals branched off from the same root as us. That's why this stage is marked as a side branch.", "Larger average brain than modern humans, in a long skull with a rounded \"bun\" at the back.", "Many people today carry 1 to 2% Neanderthal DNA from interbreeding."] },
    { key: "sapiens", name: "Homo sapiens", nick: "Us", ma: 0.3, brain: "about 1,350 cc", where: "Worldwide", photo: "sapiens",
      p: { vault: 124, vlen: 112, forehead: 1, brow: .12, prog: .08, faceH: 72, jaw: 56, chin: 1, canine: .05, bun: 0, crest: 0, molar: .15 },
      facts: ["Our species appears in Africa around 300,000 years ago (Jebel Irhoud, Morocco).", "A tall, globe-shaped braincase, a nearly vertical forehead and a small face tucked under it.", "The only species here with a true bony chin."] }
  ]
},
{
  id: "birds", title: "Dinosaurs to birds", short: "Dino → Bird", rig: "dino",
  intro: "Birds are living dinosaurs. Slide from a small, toothy, ground-running theropod to a modern bird and watch arms turn into wings, the bony tail shrink into a stub with a fan of feathers, and teeth give way to a beak.",
  note: "These animals overlapped in time, so the order shows how bird features were built up step by step, not a line of grandparents. Feathers came first, flight later.",
  order: "body plan",
  stages: [
    { key: "compy", name: "Compsognathus", nick: "small theropod", ma: 150, size: "about 1 m long, chicken-sized", where: "Germany, France", photo: "compy",
      p: { size: 1, snout: 1, teeth: 1, beak: 0, neck: .8, arm: .2, feather: .12, claw: 1, tail: 1, fan: 0, legwing: 0, keel: 0, crest: 0, upright: 0 },
      facts: ["A small, fast predator that ate lizards (one was found with a lizard in its stomach).", "Short arms with clawed fingers, a long bony tail for balance.", "Close relatives were covered in simple, fuzzy filaments: early feathers."] },
    { key: "microraptor", name: "Microraptor", nick: "four-winged dinosaur", ma: 120, size: "about 80 cm long", where: "China", photo: "microraptor",
      p: { size: 1, snout: .8, teeth: .9, beak: 0, neck: .7, arm: .75, feather: .75, claw: .8, tail: .9, fan: .5, legwing: 1, keel: .1, crest: .2, upright: .1 },
      facts: ["Had long flight feathers on its arms and its legs: four wings.", "Probably glided between trees. Its feathers were glossy black, like a crow's.", "A raptor (dromaeosaur), a close cousin of Velociraptor."] },
    { key: "archaeo", name: "Archaeopteryx", nick: "first bird", ma: 150, size: "about 50 cm long, raven-sized", where: "Germany", photo: "archaeo",
      p: { size: 1, snout: .65, teeth: .75, beak: 0, neck: .65, arm: .9, feather: .9, claw: .75, tail: .8, fan: .75, legwing: .3, keel: .15, crest: 0, upright: .25 },
      facts: ["Found in 1861, just two years after Darwin's Origin of Species: a perfect in-between animal.", "Real wings with flight feathers, but still teeth, clawed fingers and a long bony tail.", "Only about a dozen skeletons are known, all from Solnhofen limestone."] },
    { key: "confucius", name: "Confuciusornis", nick: "first beak", ma: 125, size: "about 50 cm long", where: "China", photo: "confucius",
      p: { size: .95, snout: .4, teeth: 0, beak: .9, neck: .6, arm: .95, feather: 1, claw: .5, tail: .1, fan: .6, legwing: 0, keel: .3, crest: .1, upright: .45 },
      facts: ["The earliest known bird with a toothless, horny beak.", "Its bony tail had shrunk to a short stub (a pygostyle), like modern birds.", "Thousands of fossils are known; some males had two long ribbon tail feathers."] },
    { key: "ichthyornis", name: "Ichthyornis", nick: "toothed seabird", ma: 90, size: "about 30 cm long, tern-sized", where: "Kansas, Alabama, Canada", photo: "ichthyornis",
      p: { size: .9, snout: .55, teeth: .5, beak: .6, neck: .55, arm: 1, feather: 1, claw: .1, tail: .05, fan: .8, legwing: 0, keel: .9, crest: 0, upright: .5 },
      facts: ["Looked like a modern seabird, with a deep keel on its breastbone for strong flapping muscles.", "Still had teeth in its jaws, but a small beak at the tip.", "Lived over the shallow inland sea that once split North America in two."] },
    { key: "modernbird", name: "Modern bird (pigeon)", nick: "living dinosaur", ma: 0, size: "about 32 cm long", where: "Worldwide", photo: "modernbird",
      p: { size: .85, snout: .3, teeth: 0, beak: 1, neck: .5, arm: 1, feather: 1, claw: 0, tail: 0, fan: .9, legwing: 0, keel: 1, crest: 0, upright: .6 },
      facts: ["About 11,000 living species of birds: the dinosaurs that survived the asteroid 66 million years ago.", "Hollow bones, a wishbone and three-toed feet are dinosaur traits birds kept.", "The finger bones are fused into the wing, the tail is a short stub, the jaws are a toothless beak."] }
  ]
},
{
  id: "tetrapods", title: "Fish to four legs", short: "Fish → Land", rig: "tetra",
  intro: "About 375 million years ago, lobe-finned fish in shallow Devonian swamps began to change. Slide to watch fins become limbs with fingers, the head flatten like a crocodile's, a neck appear and the tail fin shrink.",
  note: "The first limbs evolved in water, for pushing through weedy shallows, before any animal walked on land.",
  stages: [
    { key: "eusthen", name: "Eusthenopteron", nick: "lobe-finned fish", ma: 385, size: "up to 1.8 m long", where: "Quebec, Canada", photo: "eusthen",
      p: { len: 300, flat: 0, neck: 0, limb: 0, digits: 0, tailfin: 1, dorsal: 1, belly: 0, water: 1 },
      facts: ["A fish, but its fleshy fins already held the same bones as your upper arm, forearm and wrist.", "Breathed with gills and possibly air.", "One of the best-studied fossil fish: thousands come from Miguasha, Quebec."] },
    { key: "tiktaalik", name: "Tiktaalik roseae", nick: "\"fishapod\"", ma: 375, size: "up to 2.7 m long", where: "Ellesmere Island, Arctic Canada", photo: "tiktaalik",
      p: { len: 290, flat: .75, neck: .7, limb: .4, digits: 0, tailfin: .6, dorsal: 0, belly: .2, water: .7 },
      facts: ["Found in 2004 by scientists who predicted where rocks of the right age and type would be.", "Flat head with eyes on top, a mobile neck, and sturdy fins with a wrist that could prop it up.", "Still had scales, fins and gills: half fish, half tetrapod."] },
    { key: "acanth", name: "Acanthostega", nick: "early tetrapod", ma: 365, size: "about 60 cm long", where: "Greenland", photo: "acanth",
      p: { len: 250, flat: .9, neck: .85, limb: .9, digits: 8, tailfin: .45, dorsal: 0, belly: .35, water: .6 },
      facts: ["Had real legs with eight fingers on each hand: the first limbs weren't five-fingered.", "Its legs were too weak to walk well on land; it lived mostly in water.", "Kept gills and a fish-like tail fin."] },
    { key: "ichthyo", name: "Ichthyostega", nick: "early tetrapod", ma: 365, size: "about 1.5 m long", where: "Greenland", photo: "ichthyo",
      p: { len: 280, flat: 1, neck: 1, limb: 1, digits: 7, tailfin: .25, dorsal: 0, belly: .55, water: .3 },
      facts: ["Seven toes on its back feet, and strong shoulders and ribs that could hold its body up.", "Probably hauled itself across mud a bit like a seal.", "Every four-limbed animal since, frogs to birds to us, descends from relatives of animals like this."] }
  ]
},
{
  id: "whales", title: "Land mammals to whales", short: "Whales", rig: "whale",
  intro: "Whales descend from small, deer-like land mammals. In about 10 million years their ancestors went from wading in streams to living fully at sea. Watch the legs shrink, the nostrils slide back to become a blowhole, and a tail fluke appear.",
  note: "Whales' closest living relatives are hippos. Early whales were found in Pakistan and Egypt, along the shores of the vanished Tethys Sea.",
  stages: [
    { key: "pakicetus", name: "Pakicetus", nick: "walking whale ancestor", ma: 50, size: "about 1 to 2 m long, wolf-sized", where: "Pakistan", photo: "pakicetus",
      p: { len: 200, depth: 92, snout: .55, legs: 84, hind: 1, fluke: 0, nostril: 0, fur: 1, water: 0 },
      facts: ["Lived on land and waded in streams; it looked more like a dog than a whale.", "Its ear bones have the thick, curled shape found only in whales.", "Ate fish and small animals near the water."] },
    { key: "ambulo", name: "Ambulocetus", nick: "\"walking whale\"", ma: 49, size: "about 3 m long", where: "Pakistan", photo: "ambulo",
      p: { len: 260, depth: 90, snout: .9, legs: 52, hind: 1, fluke: 0, nostril: .1, fur: .6, water: .4 },
      facts: ["Lived like a crocodile: ambushing prey from the water's edge.", "Big webbed feet for paddling, but could still walk on land.", "Its name means \"walking, swimming whale\"."] },
    { key: "rodho", name: "Rodhocetus", nick: "", ma: 47, size: "about 3 m long", where: "Pakistan", photo: "rodho",
      p: { len: 300, depth: 86, snout: .9, legs: 34, hind: .9, fluke: .1, nostril: .35, fur: .2, water: .7 },
      facts: ["Spent most of its time in the sea, swimming with its powerful hind legs and tail.", "Its nostrils had moved partway back up the snout.", "Still had ankle bones shaped like a hippo's, linking whales to even-toed hoofed mammals."] },
    { key: "dorudon", name: "Dorudon", nick: "", ma: 40, size: "about 5 m long", where: "Egypt (Wadi al-Hitan)", photo: "dorudon",
      p: { len: 340, depth: 90, snout: .75, legs: 20, hind: .25, fluke: .8, nostril: .7, fur: 0, water: 1 },
      facts: ["Fully aquatic: it could never leave the water.", "Tiny back legs, about 12 cm long, still hung from its body, too small to use for walking.", "Its fossils lie in Egypt's \"Valley of the Whales\", now a desert."] },
    { key: "basilo", name: "Modern whale", nick: "today's toothed whales", ma: 0, size: "1.5 m (porpoises) to 18 m (sperm whale)", where: "All oceans", photo: "basilo",
      p: { len: 330, depth: 112, snout: .4, legs: 26, hind: 0, fluke: 1, nostril: 1, fur: 0, water: 1 },
      facts: ["The front legs became flippers; the back legs are gone except for small bones buried deep in the body.", "Breathes through a blowhole on top of the head.", "The real photo shows Basilosaurus, a giant cousin of Dorudon from 40 million years ago, at the Smithsonian."] }
  ]
},
{
  id: "horses", title: "The horse family", short: "Horses", rig: "horse",
  intro: "The first horses were dog-sized forest animals with several toes on each foot. Over 55 million years, as forests gave way to grasslands, horses grew taller, their legs got longer and their side toes shrank until only one remained: the hoof.",
  note: "Horse evolution was a branching bush too; these are well-known steps, not a single line. The close-up shows the bones of the front foot.",
  stages: [
    { key: "eohippus", name: "Eohippus (Hyracotherium)", nick: "\"dawn horse\"", ma: 52, size: "about 30 to 60 cm tall at the shoulder", where: "North America, Europe", photo: "eohippus",
      p: { size: .55, leg: .1, toes: 1, four: 1, face: .1, neck: .1, arch: 1, mane: 0 },
      facts: ["Fox-sized, with four toes on its front feet and three on the back.", "Browsed on soft leaves and fruit in warm forests.", "Arched back and short face: it didn't look much like a horse at all."] },
    { key: "mesohippus", name: "Mesohippus", nick: "", ma: 35, size: "about 60 cm tall", where: "North America", photo: "mesohippus",
      p: { size: .7, leg: .35, toes: .85, four: 0, face: .35, neck: .3, arch: .6, mane: .2 },
      facts: ["Three toes on each foot, with the middle toe the biggest.", "Longer legs and a straighter back than Eohippus.", "Lived as forests began to open up into woodland."] },
    { key: "merychippus", name: "Merychippus", nick: "", ma: 15, size: "about 1 m tall, pony-sized", where: "North America", photo: "merychippus",
      p: { size: .85, leg: .7, toes: .4, four: 0, face: .7, neck: .7, arch: .2, mane: .7 },
      facts: ["Still three toes, but the side toes no longer touched the ground when it stood.", "Tall, tough grinding teeth for a new food: grass.", "A fast runner of open plains, the first real grazer."] },
    { key: "equus", name: "Equus", nick: "modern horse", ma: 0, size: "about 1.6 m tall", where: "Worldwide (domestic)", photo: "equus",
      p: { size: 1, leg: 1, toes: 0, four: 0, face: 1, neck: 1, arch: 0, mane: 1 },
      facts: ["One toe per foot: the hoof is a giant toenail on the middle toe.", "The side toes survive as thin splint bones along the cannon bone.", "Horses evolved in North America, died out there about 10,000 years ago, and returned with Europeans."] }
  ]
}
];
