// Exhaustive catalog of common animals (A-Z) with procedural 3D silhouette traits
// Archetypes: 'quadruped' | 'bird' | 'aquatic' | 'serpent' | 'turtle' | 'biped'

const RAW_ANIMALS = {
  // A
  aardvark: { arch: 'quadruped', ears: 'tall', snout: 'long', tail: 'thick', scale: 0.95 },
  albatross: { arch: 'bird', wings: 'wide', beak: 'long', scale: 1.1 },
  alligator: { arch: 'quadruped', bodyScale: [1.6, 0.45, 0.95], legScale: 0.45, snout: 'long', tail: 'thick', scale: 1.05 },
  alpaca: { arch: 'quadruped', neckScale: 1.8, ears: 'pointed', tail: 'short', scale: 1.05 },
  anaconda: { arch: 'serpent', scale: 1.15 },
  angelfish: { arch: 'aquatic', bodyScale: [0.7, 1.3, 0.35], fins: 'tall', scale: 0.9 },
  ant: { arch: 'quadruped', bodyScale: [1.1, 0.6, 0.65], legScale: 0.65, ears: 'none', scale: 0.72 },
  antelope: { arch: 'quadruped', horns: 'curved', neckScale: 1.3, legScale: 1.25, scale: 1.05 },
  ape: { arch: 'biped', scale: 1.05 },
  armadillo: { arch: 'quadruped', shell: 'domed', ears: 'pointed', snout: 'pointed', legScale: 0.55, scale: 0.85 },

  // B
  baboon: { arch: 'quadruped', snout: 'medium', tail: 'curved', scale: 0.95 },
  badger: { arch: 'quadruped', bodyScale: [1.2, 0.75, 0.9], legScale: 0.55, snout: 'pointed', scale: 0.88 },
  bat: { arch: 'bird', wings: 'wide', ears: 'tall', beak: 'short', scale: 0.82 },
  bear: { arch: 'quadruped', bodyScale: [1.3, 1.1, 1.15], ears: 'round', tail: 'short', scale: 1.2 },
  beaver: { arch: 'quadruped', bodyScale: [1.15, 0.85, 0.95], tail: 'flat', ears: 'round', scale: 0.9 },
  bee: { arch: 'bird', bodyScale: [0.85, 0.75, 0.75], wings: 'short', beak: 'none', scale: 0.72 },
  beetle: { arch: 'turtle', bodyScale: [1.0, 0.65, 0.85], scale: 0.75 },
  bison: { arch: 'quadruped', bodyScale: [1.4, 1.15, 1.15], hump: true, horns: 'short', mane: true, scale: 1.22 },
  boar: { arch: 'quadruped', bodyScale: [1.2, 0.9, 0.95], tusks: true, snout: 'flat', scale: 1.0 },
  bobcat: { arch: 'quadruped', ears: 'tufted', tail: 'short', scale: 0.92 },
  buffalo: { arch: 'quadruped', bodyScale: [1.35, 1.1, 1.1], horns: 'wide', scale: 1.2 },
  bull: { arch: 'quadruped', bodyScale: [1.35, 1.05, 1.05], horns: 'wide', scale: 1.15 },
  butterfly: { arch: 'bird', bodyScale: [0.7, 0.45, 0.45], wings: 'wide', beak: 'none', scale: 0.82 },

  // C
  camel: { arch: 'quadruped', neckScale: 1.7, legScale: 1.3, hump: true, scale: 1.18 },
  capybara: { arch: 'quadruped', bodyScale: [1.25, 0.9, 0.95], ears: 'round', tail: 'none', scale: 0.95 },
  caribou: { arch: 'quadruped', antlers: true, legScale: 1.2, scale: 1.12 },
  cat: { arch: 'quadruped', ears: 'pointed', tail: 'long', scale: 0.85 },
  caterpillar: { arch: 'serpent', scale: 0.85 },
  cheetah: { arch: 'quadruped', bodyScale: [1.3, 0.75, 0.75], legScale: 1.2, tail: 'long', ears: 'round', scale: 1.02 },
  chicken: { arch: 'bird', wings: 'short', crest: true, scale: 0.82 },
  chimpanzee: { arch: 'biped', ears: 'round', scale: 0.98 },
  chinchilla: { arch: 'quadruped', ears: 'tall', tail: 'bushy', scale: 0.76 },
  chipmunk: { arch: 'quadruped', ears: 'round', tail: 'bushy', scale: 0.74 },
  cobra: { arch: 'serpent', hood: true, scale: 1.0 },
  cockatoo: { arch: 'bird', crest: true, beak: 'hooked', scale: 0.88 },
  cougar: { arch: 'quadruped', bodyScale: [1.3, 0.82, 0.82], tail: 'long', ears: 'round', scale: 1.05 },
  cow: { arch: 'quadruped', bodyScale: [1.35, 1.05, 1.05], horns: 'short', tail: 'long', scale: 1.12 },
  coyote: { arch: 'quadruped', ears: 'pointed', snout: 'pointed', tail: 'bushy', scale: 0.95 },
  crab: { arch: 'turtle', bodyScale: [1.1, 0.45, 1.25], claws: true, scale: 0.85 },
  crane: { arch: 'bird', neckScale: 1.8, legScale: 1.7, beak: 'long', scale: 1.05 },
  crocodile: { arch: 'quadruped', bodyScale: [1.65, 0.45, 0.95], legScale: 0.45, snout: 'long', tail: 'thick', scale: 1.08 },
  crow: { arch: 'bird', beak: 'medium', scale: 0.84 },

  // D
  deer: { arch: 'quadruped', antlers: true, legScale: 1.25, tail: 'short', scale: 1.05 },
  dingo: { arch: 'quadruped', ears: 'pointed', snout: 'pointed', tail: 'bushy', scale: 0.95 },
  dog: { arch: 'quadruped', ears: 'floppy', snout: 'medium', tail: 'curved', scale: 0.92 },
  dolphin: { arch: 'aquatic', snout: 'long', dorsal: true, scale: 1.08 },
  donkey: { arch: 'quadruped', ears: 'tall', tail: 'long', scale: 1.02 },
  dove: { arch: 'bird', wings: 'medium', scale: 0.82 },
  dragonfly: { arch: 'bird', bodyScale: [1.3, 0.45, 0.45], wings: 'wide', beak: 'none', scale: 0.82 },
  duck: { arch: 'bird', beak: 'flat', neckScale: 1.2, scale: 0.85 },

  // E
  eagle: { arch: 'bird', wings: 'wide', beak: 'hooked', scale: 1.08 },
  eel: { arch: 'serpent', scale: 1.0 },
  elephant: { arch: 'quadruped', bodyScale: [1.45, 1.25, 1.2], trunk: true, ears: 'flat', tusks: true, scale: 1.3 },
  elk: { arch: 'quadruped', antlers: true, neckScale: 1.3, legScale: 1.25, scale: 1.15 },
  emu: { arch: 'bird', neckScale: 1.9, legScale: 1.75, wings: 'short', scale: 1.08 },

  // F
  falcon: { arch: 'bird', wings: 'wide', beak: 'hooked', scale: 0.96 },
  ferret: { arch: 'quadruped', bodyScale: [1.45, 0.55, 0.65], legScale: 0.5, tail: 'long', scale: 0.8 },
  finch: { arch: 'bird', scale: 0.74 },
  flamingo: { arch: 'bird', neckScale: 2.1, legScale: 1.9, beak: 'hooked', scale: 1.05 },
  fox: { arch: 'quadruped', ears: 'pointed', snout: 'pointed', tail: 'bushy', scale: 0.9 },
  frog: { arch: 'quadruped', bodyScale: [0.95, 0.7, 1.0], legScale: 0.65, ears: 'none', tail: 'none', scale: 0.78 },

  // G
  gazelle: { arch: 'quadruped', horns: 'curved', legScale: 1.35, neckScale: 1.3, scale: 1.0 },
  gecko: { arch: 'quadruped', bodyScale: [1.35, 0.45, 0.75], legScale: 0.45, tail: 'long', ears: 'none', scale: 0.8 },
  gerbil: { arch: 'quadruped', ears: 'round', tail: 'long', scale: 0.72 },
  giraffe: { arch: 'quadruped', neckScale: 2.8, legScale: 1.65, horns: 'short', scale: 1.22 },
  goat: { arch: 'quadruped', horns: 'curved', ears: 'pointed', tail: 'short', scale: 0.95 },
  goose: { arch: 'bird', neckScale: 1.5, beak: 'flat', scale: 0.95 },
  gopher: { arch: 'quadruped', bodyScale: [1.1, 0.8, 0.85], ears: 'round', legScale: 0.55, scale: 0.8 },
  gorilla: { arch: 'biped', bodyScale: [1.3, 1.2, 1.2], scale: 1.2 },
  grasshopper: { arch: 'quadruped', bodyScale: [1.25, 0.6, 0.65], legScale: 0.9, ears: 'none', scale: 0.76 },
  grizzly: { arch: 'quadruped', bodyScale: [1.35, 1.15, 1.15], ears: 'round', tail: 'short', scale: 1.22 },
  guineapig: { arch: 'quadruped', bodyScale: [1.1, 0.8, 0.9], ears: 'round', tail: 'none', scale: 0.75 },

  // H
  hamster: { arch: 'quadruped', bodyScale: [1.0, 0.85, 0.9], ears: 'round', tail: 'short', scale: 0.72 },
  hare: { arch: 'quadruped', ears: 'tall', legScale: 1.05, tail: 'short', scale: 0.86 },
  hawk: { arch: 'bird', wings: 'wide', beak: 'hooked', scale: 0.98 },
  hedgehog: { arch: 'quadruped', shell: 'spiky', snout: 'pointed', legScale: 0.45, scale: 0.78 },
  heron: { arch: 'bird', neckScale: 1.85, legScale: 1.7, beak: 'long', scale: 1.02 },
  hippo: { arch: 'quadruped', bodyScale: [1.45, 1.15, 1.25], legScale: 0.7, ears: 'round', snout: 'wide', scale: 1.22 },
  hippopotamus: { arch: 'quadruped', bodyScale: [1.45, 1.15, 1.25], legScale: 0.7, ears: 'round', snout: 'wide', scale: 1.22 },
  horse: { arch: 'quadruped', neckScale: 1.45, legScale: 1.3, mane: true, tail: 'long', scale: 1.15 },
  hummingbird: { arch: 'bird', beak: 'long', wings: 'short', scale: 0.74 },
  hyena: { arch: 'quadruped', ears: 'round', snout: 'medium', tail: 'bushy', scale: 0.98 },

  // I
  ibex: { arch: 'quadruped', horns: 'curved', scale: 1.02 },
  ibis: { arch: 'bird', neckScale: 1.5, beak: 'long', legScale: 1.4, scale: 0.92 },
  iguana: { arch: 'quadruped', bodyScale: [1.4, 0.5, 0.8], legScale: 0.5, tail: 'long', crest: true, scale: 0.92 },
  impala: { arch: 'quadruped', horns: 'curved', legScale: 1.3, scale: 1.02 },

  // J
  jackal: { arch: 'quadruped', ears: 'pointed', snout: 'pointed', tail: 'bushy', scale: 0.94 },
  jaguar: { arch: 'quadruped', bodyScale: [1.28, 0.9, 0.92], tail: 'long', ears: 'round', scale: 1.05 },
  jellyfish: { arch: 'aquatic', bodyScale: [0.95, 1.1, 0.95], tentacles: true, scale: 0.95 },

  // K
  kangaroo: { arch: 'biped', ears: 'tall', tail: 'thick', scale: 1.08 },
  kingfisher: { arch: 'bird', beak: 'long', crest: true, scale: 0.8 },
  koala: { arch: 'biped', ears: 'round', scale: 0.88 },
  komodo: { arch: 'quadruped', bodyScale: [1.55, 0.55, 0.95], legScale: 0.55, tail: 'thick', scale: 1.05 },
  kudu: { arch: 'quadruped', horns: 'curved', legScale: 1.3, scale: 1.08 },

  // L
  lemur: { arch: 'biped', tail: 'long', ears: 'round', scale: 0.88 },
  leopard: { arch: 'quadruped', bodyScale: [1.28, 0.85, 0.88], tail: 'long', ears: 'round', scale: 1.04 },
  lion: { arch: 'quadruped', mane: true, tail: 'long', ears: 'round', scale: 1.15 },
  lizard: { arch: 'quadruped', bodyScale: [1.4, 0.45, 0.75], legScale: 0.45, tail: 'long', ears: 'none', scale: 0.82 },
  llama: { arch: 'quadruped', neckScale: 1.9, ears: 'tall', tail: 'short', scale: 1.1 },
  lobster: { arch: 'turtle', bodyScale: [1.4, 0.55, 0.75], claws: true, scale: 0.9 },
  lynx: { arch: 'quadruped', ears: 'tufted', tail: 'short', scale: 0.95 },

  // M
  macaw: { arch: 'bird', beak: 'hooked', tail: 'long', scale: 0.92 },
  manatee: { arch: 'aquatic', bodyScale: [1.35, 1.0, 1.0], scale: 1.1 },
  mandrill: { arch: 'quadruped', snout: 'long', scale: 0.98 },
  marmot: { arch: 'quadruped', bodyScale: [1.15, 0.85, 0.9], ears: 'round', tail: 'bushy', scale: 0.86 },
  meerkat: { arch: 'biped', tail: 'long', scale: 0.8 },
  mink: { arch: 'quadruped', bodyScale: [1.4, 0.55, 0.65], legScale: 0.5, tail: 'long', scale: 0.8 },
  mole: { arch: 'quadruped', bodyScale: [1.1, 0.8, 0.9], legScale: 0.4, snout: 'pointed', ears: 'none', scale: 0.76 },
  mongoose: { arch: 'quadruped', bodyScale: [1.35, 0.6, 0.7], tail: 'long', scale: 0.84 },
  monkey: { arch: 'biped', tail: 'long', ears: 'round', scale: 0.92 },
  moose: { arch: 'quadruped', antlers: true, bodyScale: [1.35, 1.15, 1.1], legScale: 1.4, scale: 1.25 },
  mouse: { arch: 'quadruped', ears: 'round', tail: 'long', snout: 'pointed', scale: 0.72 },
  mule: { arch: 'quadruped', ears: 'tall', mane: true, tail: 'long', scale: 1.08 },

  // N
  narwhal: { arch: 'aquatic', horn: 'spiral', scale: 1.12 },
  newt: { arch: 'quadruped', bodyScale: [1.4, 0.45, 0.7], legScale: 0.45, tail: 'long', ears: 'none', scale: 0.78 },
  nightingale: { arch: 'bird', scale: 0.76 },

  // O
  ocelot: { arch: 'quadruped', ears: 'round', tail: 'long', scale: 0.94 },
  octopus: { arch: 'aquatic', bodyScale: [0.95, 1.1, 0.95], tentacles: true, scale: 1.02 },
  opossum: { arch: 'quadruped', snout: 'pointed', tail: 'long', ears: 'round', scale: 0.85 },
  orangutan: { arch: 'biped', bodyScale: [1.25, 1.15, 1.1], scale: 1.1 },
  orca: { arch: 'aquatic', bodyScale: [1.4, 1.0, 1.0], dorsal: true, scale: 1.2 },
  ostrich: { arch: 'bird', neckScale: 2.2, legScale: 1.9, wings: 'short', scale: 1.15 },
  otter: { arch: 'quadruped', bodyScale: [1.4, 0.65, 0.75], legScale: 0.5, tail: 'thick', ears: 'round', scale: 0.9 },
  owl: { arch: 'bird', bodyScale: [0.95, 1.15, 0.95], ears: 'tufted', beak: 'hooked', scale: 0.92 },
  ox: { arch: 'quadruped', bodyScale: [1.4, 1.1, 1.1], horns: 'wide', scale: 1.18 },

  // P
  panda: { arch: 'quadruped', bodyScale: [1.28, 1.1, 1.12], ears: 'round', tail: 'short', scale: 1.12 },
  panther: { arch: 'quadruped', bodyScale: [1.3, 0.85, 0.85], tail: 'long', ears: 'round', scale: 1.05 },
  parrot: { arch: 'bird', beak: 'hooked', tail: 'long', scale: 0.88 },
  peacock: { arch: 'bird', tail: 'fan', crest: true, neckScale: 1.4, scale: 1.02 },
  pelican: { arch: 'bird', beak: 'long', wings: 'wide', scale: 1.02 },
  penguin: { arch: 'biped', bodyScale: [0.85, 1.05, 0.85], beak: 'short', wings: 'short', scale: 0.9 },
  pheasant: { arch: 'bird', tail: 'long', scale: 0.92 },
  pig: { arch: 'quadruped', bodyScale: [1.2, 0.95, 1.0], snout: 'flat', ears: 'floppy', tail: 'short', scale: 0.95 },
  pigeon: { arch: 'bird', scale: 0.8 },
  platypus: { arch: 'quadruped', bodyScale: [1.3, 0.6, 0.85], beak: 'flat', tail: 'flat', legScale: 0.45, scale: 0.86 },
  polarbear: { arch: 'quadruped', bodyScale: [1.35, 1.15, 1.15], ears: 'round', tail: 'short', scale: 1.22 },
  pony: { arch: 'quadruped', neckScale: 1.3, mane: true, tail: 'long', scale: 0.98 },
  porcupine: { arch: 'quadruped', shell: 'spiky', legScale: 0.55, scale: 0.9 },
  porpoise: { arch: 'aquatic', dorsal: true, scale: 1.02 },
  puffin: { arch: 'bird', beak: 'medium', scale: 0.84 },
  puma: { arch: 'quadruped', bodyScale: [1.3, 0.85, 0.85], tail: 'long', ears: 'round', scale: 1.04 },
  python: { arch: 'serpent', scale: 1.1 },

  // Q
  quail: { arch: 'bird', crest: true, scale: 0.78 },
  quokka: { arch: 'biped', ears: 'round', tail: 'short', scale: 0.82 },

  // R
  rabbit: { arch: 'quadruped', ears: 'tall', tail: 'short', scale: 0.84 },
  raccoon: { arch: 'quadruped', ears: 'pointed', tail: 'bushy', scale: 0.88 },
  ram: { arch: 'quadruped', horns: 'curved', scale: 1.04 },
  rat: { arch: 'quadruped', ears: 'round', snout: 'pointed', tail: 'long', scale: 0.78 },
  rattlesnake: { arch: 'serpent', scale: 1.02 },
  raven: { arch: 'bird', beak: 'medium', wings: 'wide', scale: 0.9 },
  reindeer: { arch: 'quadruped', antlers: true, legScale: 1.2, scale: 1.12 },
  rhino: { arch: 'quadruped', bodyScale: [1.45, 1.15, 1.2], horn: 'nose', scale: 1.25 },
  rhinoceros: { arch: 'quadruped', bodyScale: [1.45, 1.15, 1.2], horn: 'nose', scale: 1.25 },
  robin: { arch: 'bird', scale: 0.76 },
  rooster: { arch: 'bird', crest: true, tail: 'fan', scale: 0.88 },

  // S
  salamander: { arch: 'quadruped', bodyScale: [1.45, 0.45, 0.75], legScale: 0.45, tail: 'long', ears: 'none', scale: 0.82 },
  salmon: { arch: 'aquatic', scale: 0.92 },
  scorpion: { arch: 'turtle', claws: true, tail: 'curved', scale: 0.88 },
  seagull: { arch: 'bird', wings: 'wide', scale: 0.88 },
  seahorse: { arch: 'biped', snout: 'long', tail: 'curved', scale: 0.84 },
  seal: { arch: 'aquatic', bodyScale: [1.3, 0.85, 0.9], scale: 1.0 },
  shark: { arch: 'aquatic', bodyScale: [1.45, 0.85, 0.85], dorsal: true, scale: 1.15 },
  sheep: { arch: 'quadruped', bodyScale: [1.2, 1.05, 1.1], ears: 'floppy', tail: 'short', scale: 0.98 },
  shrew: { arch: 'quadruped', snout: 'long', ears: 'round', tail: 'long', scale: 0.72 },
  skunk: { arch: 'quadruped', tail: 'bushy', ears: 'round', scale: 0.84 },
  sloth: { arch: 'biped', scale: 0.94 },
  snail: { arch: 'turtle', shell: 'domed', scale: 0.78 },
  snake: { arch: 'serpent', scale: 1.02 },
  sparrow: { arch: 'bird', scale: 0.74 },
  spider: { arch: 'turtle', bodyScale: [0.8, 0.65, 0.8], scale: 0.82 },
  squid: { arch: 'aquatic', bodyScale: [1.35, 0.7, 0.7], tentacles: true, scale: 1.0 },
  squirrel: { arch: 'quadruped', ears: 'pointed', tail: 'bushy', scale: 0.78 },
  starfish: { arch: 'turtle', bodyScale: [1.2, 0.25, 1.2], scale: 0.84 },
  stingray: { arch: 'aquatic', bodyScale: [1.1, 0.25, 1.45], scale: 1.04 },
  stork: { arch: 'bird', neckScale: 1.8, legScale: 1.7, beak: 'long', scale: 1.02 },
  swan: { arch: 'bird', neckScale: 2.0, wings: 'wide', beak: 'flat', scale: 1.02 },

  // T
  tapir: { arch: 'quadruped', bodyScale: [1.25, 0.95, 0.95], snout: 'long', ears: 'round', scale: 1.02 },
  tiger: { arch: 'quadruped', bodyScale: [1.35, 0.95, 0.95], tail: 'long', ears: 'round', scale: 1.12 },
  toad: { arch: 'quadruped', bodyScale: [1.0, 0.78, 1.05], legScale: 0.55, ears: 'none', tail: 'none', scale: 0.82 },
  tortoise: { arch: 'turtle', shell: 'domed', scale: 0.96 },
  toucan: { arch: 'bird', beak: 'long', scale: 0.9 },
  trout: { arch: 'aquatic', scale: 0.88 },
  turkey: { arch: 'bird', tail: 'fan', bodyScale: [1.15, 1.1, 1.1], scale: 0.98 },
  turtle: { arch: 'turtle', shell: 'domed', scale: 0.92 },

  // U
  urchin: { arch: 'turtle', shell: 'spiky', scale: 0.8 },
  urial: { arch: 'quadruped', horns: 'curved', scale: 1.0 },

  // V
  viper: { arch: 'serpent', scale: 1.0 },
  vulture: { arch: 'bird', wings: 'wide', neckScale: 1.35, beak: 'hooked', scale: 1.04 },

  // W
  wallaby: { arch: 'biped', ears: 'tall', tail: 'thick', scale: 0.92 },
  walrus: { arch: 'aquatic', bodyScale: [1.35, 1.05, 1.05], tusks: true, scale: 1.15 },
  warthog: { arch: 'quadruped', tusks: true, mane: true, snout: 'flat', scale: 0.98 },
  wasp: { arch: 'bird', bodyScale: [1.05, 0.55, 0.55], wings: 'short', beak: 'none', scale: 0.74 },
  weasel: { arch: 'quadruped', bodyScale: [1.45, 0.5, 0.6], legScale: 0.45, tail: 'long', scale: 0.78 },
  whale: { arch: 'aquatic', bodyScale: [1.65, 1.15, 1.15], scale: 1.32 },
  wolf: { arch: 'quadruped', ears: 'pointed', snout: 'pointed', tail: 'bushy', scale: 1.02 },
  wolverine: { arch: 'quadruped', bodyScale: [1.2, 0.85, 0.95], tail: 'bushy', scale: 0.94 },
  wombat: { arch: 'quadruped', bodyScale: [1.2, 0.9, 1.0], legScale: 0.55, ears: 'round', tail: 'none', scale: 0.9 },
  woodpecker: { arch: 'bird', beak: 'long', crest: true, scale: 0.82 },
  worm: { arch: 'serpent', scale: 0.82 },

  // X
  xerus: { arch: 'quadruped', ears: 'round', tail: 'bushy', scale: 0.82 },

  // Y
  yak: { arch: 'quadruped', bodyScale: [1.35, 1.15, 1.15], horns: 'wide', mane: true, scale: 1.18 },

  // Z
  zebra: { arch: 'quadruped', neckScale: 1.45, legScale: 1.25, mane: true, tail: 'long', scale: 1.12 },
};

export function findAnimal(rawInput) {
  const cleaned = rawInput.trim().toLowerCase().replace(/[^a-z]/g, '');
  if (!cleaned) return null;
  if (RAW_ANIMALS[cleaned]) {
    return { name: cleaned, traits: RAW_ANIMALS[cleaned] };
  }
  // Support simple plural input like "tigers" -> "tiger"
  if (cleaned.endsWith('s') && RAW_ANIMALS[cleaned.slice(0, -1)]) {
    const singular = cleaned.slice(0, -1);
    return { name: singular, traits: RAW_ANIMALS[singular] };
  }
  return null;
}

export const ANIMAL_COUNT = Object.keys(RAW_ANIMALS).length;
