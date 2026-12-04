/* Strata: a simplified tree of animal life.
   ma = when this group branched off (millions of years ago, approximate; from fossils and molecular clocks).
   end = when it died out (omit for groups alive today). photo = key in photos.js, morph = "sequence/stage" link. */
(function(){
const N = (name, ma, o, kids) => Object.assign({ name, ma, kids: kids || [] }, o || {});
window.TREE = N("First animals", 700, { desc: "The common ancestor of all animals: a soft, many-celled sea creature, probably something like a sponge or a simple blob." }, [
  N("Sponges", 680, { common: "Sponges", desc: "Animals without muscles, nerves or organs that filter food from water." }),
  N("Jellyfish & corals", 650, { common: "Cnidarians", desc: "Stinging, radially shaped animals: jellyfish, sea anemones and the corals that build reefs." }),
  N("Two-sided animals", 600, { common: "Bilaterians", desc: "Animals with a left and right side, a front and back end, and a gut running through." }, [
    N("Protostomes", 580, { desc: "One of the two big branches of two-sided animals: insects, crabs, snails, octopus, worms." }, [
      N("Molluscs", 540, { desc: "Soft-bodied animals, often with shells." }, [
        N("Snails & clams", 520, { common: "Gastropods & bivalves", desc: "Shelled molluscs, on land and in water." }),
        N("Ammonites", 409, { end: 66, photo: "ammonite", desc: "Coiled-shell relatives of squid. Thousands of species, all gone with the asteroid." }),
        N("Octopus & squid", 400, { common: "Cephalopods", desc: "The smartest invertebrates; ammonites' living cousins." })
      ]),
      N("Panarthropods", 545, { desc: "Animals with paired legs: arthropods and their soft relatives." }, [
        N("Hallucigenia", 510, { end: 505, photo: "hallucig", desc: "A spiny, worm-like Cambrian oddball, related to velvet worms." }),
        N("Anomalocaris", 520, { end: 499, photo: "anomalo", desc: "Giant Cambrian predator, an early offshoot of the arthropod line." }),
        N("Arthropods", 530, { desc: "Animals with jointed legs and a hard outer skeleton." }, [
          N("Trilobites", 521, { end: 252, photo: "trilobite", desc: "Armored sea arthropods that lasted almost 270 million years." }),
          N("Spiders & scorpions", 500, { common: "Arachnids", desc: "Eight-legged arthropods; scorpions were among the first animals on land." }),
          N("Crabs & shrimp", 500, { common: "Crustaceans", desc: "Mostly aquatic arthropods with two pairs of antennae." }),
          N("Insects", 480, { photo: "meganeura", desc: "The most diverse animals on Earth, and the first to fly (about 400 million years ago). Photo: the giant dragonfly relative Meganeura." })
        ])
      ])
    ]),
    N("Deuterostomes", 580, { desc: "The other big branch of two-sided animals, which includes starfish and us." }, [
      N("Starfish & sea urchins", 540, { common: "Echinoderms", desc: "Spiny-skinned sea animals with five-part bodies. Surprisingly, they're closer relatives of ours than insects are." }),
      N("Chordates", 540, { desc: "Animals with a stiff rod along the back, a nerve cord and, as embryos, gill slits." }, [
        N("Vertebrates", 525, { desc: "Animals with a backbone and a skull." }, [
          N("Lampreys & hagfish", 500, { common: "Jawless fish", desc: "The last survivors of the first, jawless fish." }),
          N("Jawed vertebrates", 460, { desc: "Fish with jaws: a revolution in eating." }, [
            N("Armored fish", 440, { common: "Placoderms", end: 359, photo: "dunkle", desc: "Fish with bony armor plates over the head and chest, like the giant Dunkleosteus." }),
            N("Sharks & rays", 440, { common: "Cartilaginous fish", desc: "Skeletons of cartilage, not bone. Sharks are older than trees." }),
            N("Bony fish", 425, { desc: "Fish with skeletons of bone." }, [
              N("Ray-finned fish", 420, { desc: "Fins held up by thin rays: about half of all living vertebrates, from goldfish to tuna." }),
              N("Lobe-finned fish", 415, { desc: "Fish with fleshy, bony fins: the line that leads to all land vertebrates." }, [
                N("Coelacanth", 410, { desc: "A \"living fossil\" thought extinct until one was caught off South Africa in 1938." }),
                N("Lungfish", 400, { desc: "Fish that breathe air; our closest living fish relatives." }),
                N("Eusthenopteron", 385, { end: 380, photo: "eusthen", morph: "tetrapods/eusthen", desc: "Lobe-finned fish with arm bones in its fins." }),
                N("Tiktaalik", 375, { end: 372, photo: "tiktaalik", morph: "tetrapods/tiktaalik", desc: "The famous \"fishapod\": fish with a neck and wrists." }),
                N("Four-legged animals", 370, { common: "Tetrapods", morph: "tetrapods/ichthyo", desc: "Vertebrates with limbs and digits." }, [
                  N("Acanthostega", 366, { end: 360, photo: "acanth", morph: "tetrapods/acanth", desc: "Eight-fingered early tetrapod that still lived in water." }),
                  N("Amphibians", 340, { desc: "Frogs, salamanders and caecilians: they still lay eggs in water." }),
                  N("Amniotes", 320, { desc: "Animals whose eggs have a waterproof sac (the amnion), so they can breed on land." }, [
                    N("Synapsids", 315, { desc: "The mammal line: one skull opening behind each eye." }, [
                      N("Dimetrodon", 295, { end: 272, photo: "dimetrodon", desc: "A sail-backed early synapsid. Not a dinosaur: closer to us." }),
                      N("Mammals", 225, { desc: "Fur, milk and three tiny ear bones (which used to be jaw bones)." }, [
                        N("Platypus & echidnas", 180, { common: "Monotremes", desc: "Egg-laying mammals of Australia and New Guinea." }),
                        N("Marsupials", 160, { desc: "Pouched mammals: kangaroos, koalas, opossums." }),
                        N("Placental mammals", 100, { desc: "Mammals that nourish their young through a placenta." }, [
                          N("Elephants & mammoths", 65, { photo: "mammoth", desc: "Trunked mammals. Woolly mammoths lived until about 4,000 years ago." }),
                          N("Cats & dogs", 60, { common: "Carnivorans", photo: "smilodon", desc: "Meat-eating mammals. Photo: the saber-toothed cat Smilodon." }),
                          N("Horses", 56, { common: "Odd-toed hoofed mammals", photo: "eohippus", morph: "horses/eohippus", desc: "From fox-sized Eohippus to the modern horse." }),
                          N("Even-toed hoofed mammals", 62, { desc: "Pigs, deer, cows, camels, hippos and whales." }, [
                            N("Deer, cows & pigs", 55, { desc: "Hoofed plant-eaters walking on two toes." }),
                            N("Hippos", 54, { desc: "Whales' closest living relatives." }),
                            N("Whales & dolphins", 52, { common: "Cetaceans", photo: "dorudon", morph: "whales/pakicetus", desc: "Land mammals that returned to the sea about 50 million years ago." })
                          ]),
                          N("Primates", 75, { desc: "Grasping hands, forward-facing eyes, big brains." }, [
                            N("Lemurs & lorises", 65, { desc: "The earliest-branching living primates." }),
                            N("Monkeys", 45, { desc: "Old and New World monkeys." }),
                            N("Apes", 25, { desc: "Tailless primates: gibbons, orangutans, gorillas, chimps and humans." }, [
                              N("Gibbons", 18, { desc: "Small apes that swing through trees." }),
                              N("Orangutans", 15, { desc: "Red apes of Borneo and Sumatra." }),
                              N("Gorillas", 9, { desc: "The largest living primates." }),
                              N("Chimpanzees & bonobos", 7.4, { photo: "chimp", desc: "Our closest living relatives: we share about 98.8% of our DNA." }),
                              N("Human branch", 7.4, { common: "Hominins", morph: "skulls/sahel", desc: "Everything on our side of the split from chimpanzees." }, [
                                N("Sahelanthropus", 7.2, { end: 6.8, photo: "sahel", morph: "skulls/sahel", desc: "One of the oldest possible members of the human branch." }),
                                N("Ardipithecus", 4.6, { end: 4.3, photo: "ardi", morph: "skulls/ardi", desc: "Upright walker that could still climb with its feet." }),
                                N("Australopithecus", 4.2, { end: 2.0, photo: "lucy", morph: "skulls/lucy", desc: "Lucy and her relatives: upright, small-brained." }),
                                N("Homo", 2.8, { common: "Our genus", morph: "skulls/habilis", desc: "Bigger brains, stone tools." }, [
                                  N("Homo habilis", 2.3, { end: 1.6, photo: "habilis", morph: "skulls/habilis", desc: "Early toolmaker." }),
                                  N("Homo erectus", 1.9, { end: .11, photo: "erectus", morph: "skulls/erectus", desc: "The first to leave Africa." }),
                                  N("Neanderthals", .6, { end: .04, photo: "neand", morph: "skulls/neand", desc: "Our closest extinct cousins, in Europe and western Asia." }),
                                  N("Humans", .6, { common: "Homo sapiens", photo: "sapiens", morph: "skulls/sapiens", desc: "Us. Our lineage split from the Neanderthals' around 600,000 years ago; our species appears about 300,000 years ago." })
                                ])
                              ])
                            ])
                          ])
                        ])
                      ])
                    ]),
                    N("Reptiles", 312, { common: "Sauropsids", desc: "Reptiles in the broad sense, including birds." }, [
                      N("Turtles", 250, { desc: "Shelled reptiles; their exact place in the reptile tree is still debated." }),
                      N("Ichthyosaurs", 250, { end: 90, photo: "ichthyosaur", desc: "Dolphin-shaped sea reptiles." }),
                      N("Plesiosaurs", 205, { end: 66, photo: "plesio", desc: "Long-necked sea reptiles with four flippers." }),
                      N("Lizards & snakes", 240, { common: "Squamates", desc: "The largest living group of reptiles." }, [
                        N("Lizards & snakes today", 200, { desc: "Over 11,000 living species." }),
                        N("Mosasaurs", 98, { end: 66, photo: "mosasaur", desc: "Giant sea lizards, related to monitor lizards and snakes." })
                      ]),
                      N("Archosaurs", 250, { desc: "\"Ruling reptiles\": crocodiles, pterosaurs, dinosaurs and birds." }, [
                        N("Crocodiles", 235, { common: "Crocodilians", desc: "Birds' closest living relatives." }),
                        N("Pterosaurs", 228, { end: 66, desc: "Flying reptiles. Not dinosaurs, but close cousins." }),
                        N("Dinosaurs", 233, { desc: "Upright-legged archosaurs that ruled the land for 165 million years, and are still with us as birds." }, [
                          N("Bird-hipped dinosaurs", 225, { common: "Ornithischians", end: 66, desc: "Plant-eaters with beaks." }, [
                            N("Stegosaurus", 155, { end: 145, photo: "stego", desc: "Plated, spike-tailed plant-eater." }),
                            N("Triceratops", 68, { end: 66, photo: "trice", desc: "Three-horned, frilled plant-eater." })
                          ]),
                          N("Long-necked sauropods", 215, { end: 66, photo: "brachi", desc: "The biggest animals ever to walk on land." }),
                          N("Theropods", 231, { desc: "Two-legged, mostly meat-eating dinosaurs, including the ancestors of birds." }, [
                            N("Tyrannosaurus rex", 68, { end: 66, photo: "trex", desc: "One of the largest land predators ever." }),
                            N("Compsognathus", 151, { end: 149, photo: "compy", morph: "birds/compy", desc: "Small, fast theropod." }),
                            N("Microraptor", 125, { end: 120, photo: "microraptor", morph: "birds/microraptor", desc: "Four-winged raptor." }),
                            N("Birds", 155, { common: "Avialans", morph: "birds/archaeo", desc: "Feathered, flying dinosaurs." }, [
                              N("Archaeopteryx", 151, { end: 149, photo: "archaeo", morph: "birds/archaeo", desc: "The classic first bird." }),
                              N("Confuciusornis", 125, { end: 120, photo: "confucius", morph: "birds/confucius", desc: "The first known beak." }),
                              N("Ichthyornis", 95, { end: 83, photo: "ichthyornis", morph: "birds/ichthyornis", desc: "Toothed seabird." }),
                              N("Modern birds", 90, { photo: "modernbird", morph: "birds/modernbird", desc: "About 11,000 species: the dinosaurs that survived." })
                            ])
                          ])
                        ])
                      ])
                    ])
                  ])
                ])
              ])
            ])
          ])
        ])
      ])
    ])
  ])
]);
})();
