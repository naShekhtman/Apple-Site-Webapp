export interface FinishOption {
  id: string;
  name: string;
  hex: string;
  frameHex: string;
  accentHex: string;
  isLight?: boolean;
}

export type DeviceFormFactor =
  | 'duo'
  | 'pro-18'
  | 'air'
  | 'standard-17'
  | 'entry-17e'
  | 'standard-16'
  | 'legacy-2007'
  | 'legacy-4'
  | 'legacy-5s'
  | 'legacy-x'
  | 'legacy-12'
  | 'legacy-15pro';

export interface StorageOption {
  capacity: '128GB' | '256GB' | '512GB' | '1TB' | '2TB';
  priceDelta: number;
  note: string;
}

export interface LineupModel {
  id: string;
  name: string;
  tagline: string;
  era: '2026' | 'Legacy';
  releaseYear: number;
  startingPrice: number;
  monthlyPrice?: number;
  carrierDiscountEligible?: boolean;
  displaySize: string;
  displayTech: string;
  chip: string;
  camera: string;
  battery: string;
  connector: '30-pin' | 'Lightning' | 'USB-C';
  modem: string;
  thickness: string;
  weight: string;
  formFactor: DeviceFormFactor;
  finishes: FinishOption[];
  configurableId?: ConfigurableModelId;
  highlights: string[];
}

export type ConfigurableModelId =
  | 'iphone-18-pro'
  | 'iphone-18-pro-max'
  | 'iphone-duo'
  | 'iphone-air'
  | 'iphone-17'
  | 'iphone-17e'
  | 'iphone-16';

export const LINEUP_2026: LineupModel[] = [
  {
    id: 'iphone-duo',
    name: 'iPhone Duo',
    tagline: 'Unfold the largest iPhone canvas ever.',
    era: '2026',
    releaseYear: 2026,
    startingPrice: 1999,
    monthlyPrice: 83.29,
    displaySize: '7.9" inner · 6.2" cover',
    displayTech: 'Dual LTPO ProMotion OLED, 1–120Hz',
    chip: 'A20 Pro (2nm)',
    camera: 'Dual 48MP Fusion Pro · 2x optical-quality',
    battery: 'Up to 31 hrs video playback',
    connector: 'USB-C',
    modem: 'Apple C2 5G / mmWave',
    thickness: '4.4mm unfolded · 8.9mm folded',
    weight: '228 g',
    formFactor: 'duo',
    configurableId: 'iphone-duo',
    finishes: [
      { id: 'night-sky', name: 'Night Sky', hex: '#1B202C', frameHex: '#2C3344', accentHex: '#434E68' },
      { id: 'star-white', name: 'Star White', hex: '#F3F2EE', frameHex: '#DCDAD3', accentHex: '#B8B5AC', isLight: true },
    ],
    highlights: ['7.9" zero-crease OLED', 'Grade 5 titanium hinge', '256GB to 2TB storage'],
  },
  {
    id: 'iphone-18-pro',
    name: 'iPhone 18 Pro & Pro Max',
    tagline: 'Variable aperture optics. 2nm silicon.',
    era: '2026',
    releaseYear: 2026,
    startingPrice: 1199,
    monthlyPrice: 49.95,
    displaySize: '6.3" or 6.9"',
    displayTech: 'Super Retina XDR · Under-display Face ID',
    chip: 'A20 Pro (2nm)',
    camera: '48MP Triple Pro · f/1.4–f/4.0 variable aperture',
    battery: 'Up to 35 hrs video playback',
    connector: 'USB-C',
    modem: 'Apple C2 5G',
    thickness: '7.9 mm',
    weight: '196 g / 224 g',
    formFactor: 'pro-18',
    configurableId: 'iphone-18-pro',
    finishes: [
      { id: 'burgundy', name: 'Burgundy', hex: '#632635', frameHex: '#4E1D29', accentHex: '#8E3A4E' },
      { id: 'glacier', name: 'Glacier', hex: '#DCE7EE', frameHex: '#B7C8D4', accentHex: '#93AEC0', isLight: true },
      { id: 'silver', name: 'Silver', hex: '#E3E4E6', frameHex: '#C6C8CC', accentHex: '#A1A5AC', isLight: true },
      { id: 'black', name: 'Black', hex: '#1C1C1E', frameHex: '#2C2C2E', accentHex: '#48484A' },
    ],
    highlights: ['Mechanical variable aperture', 'A20 Pro 2nm · C2 modem', '6.3" ($1,199) · 6.9" Max ($1,299)'],
  },
  {
    id: 'iphone-air',
    name: 'iPhone Air',
    tagline: 'Impossible thinness. Pro power.',
    era: '2026',
    releaseYear: 2025,
    startingPrice: 1099,
    monthlyPrice: 45.79,
    displaySize: '6.5"',
    displayTech: 'ProMotion OLED, 120Hz',
    chip: 'A19 Pro (5-core GPU)',
    camera: '48MP Single Fusion · 2x Telephoto crop',
    battery: 'Up to 27 hrs video playback',
    connector: 'USB-C',
    modem: 'Apple C1X 5G',
    thickness: '5.6 mm',
    weight: '165 g',
    formFactor: 'air',
    configurableId: 'iphone-air',
    finishes: [
      { id: 'sky-blue', name: 'Sky Blue', hex: '#DAE7F2', frameHex: '#B5CBE0', accentHex: '#8AA9C7', isLight: true },
      { id: 'light-gold', name: 'Light Gold', hex: '#EFE5D5', frameHex: '#D5C7B2', accentHex: '#B7A48B', isLight: true },
      { id: 'cloud-white', name: 'Cloud White', hex: '#F4F4F2', frameHex: '#DADAD6', accentHex: '#B8B8B2', isLight: true },
      { id: 'space-black', name: 'Space Black', hex: '#202124', frameHex: '#35373B', accentHex: '#505359' },
    ],
    highlights: ['5.6mm ultra-thin titanium', 'A19 Pro chip', '256GB · 512GB · 1TB'],
  },
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    tagline: 'ProMotion speed for every day.',
    era: '2026',
    releaseYear: 2025,
    startingPrice: 899,
    monthlyPrice: 37.45,
    carrierDiscountEligible: true,
    displaySize: '6.3"',
    displayTech: 'Super Retina XDR 120Hz OLED',
    chip: 'A19 (3nm)',
    camera: '48MP Dual Fusion · Ultra Wide',
    battery: 'Up to 30 hrs video playback',
    connector: 'USB-C',
    modem: 'Qualcomm Snapdragon X75',
    thickness: '7.95 mm',
    weight: '177 g',
    formFactor: 'standard-17',
    configurableId: 'iphone-17',
    finishes: [
      { id: 'lavender', name: 'Lavender', hex: '#DDD6E8', frameHex: '#BAADD1', accentHex: '#9584B5', isLight: true },
      { id: 'sage', name: 'Sage', hex: '#CBD7C9', frameHex: '#A7B8A5', accentHex: '#7F947C', isLight: true },
      { id: 'mist-blue', name: 'Mist Blue', hex: '#C6D4E5', frameHex: '#9FB3CC', accentHex: '#7691B3', isLight: true },
      { id: 'white-17', name: 'White', hex: '#F4F4F2', frameHex: '#D8D8D4', accentHex: '#B4B4B0', isLight: true },
      { id: 'obsidian', name: 'Black', hex: '#222326', frameHex: '#3A3B40', accentHex: '#55575E' },
    ],
    highlights: ['6.3" 120Hz ProMotion', '256GB base storage', '$899 w/ carrier · $929 unlocked'],
  },
  {
    id: 'iphone-17e',
    name: 'iPhone 17e',
    tagline: 'Essential A19 power. Exceptional value.',
    era: '2026',
    releaseYear: 2026,
    startingPrice: 699,
    monthlyPrice: 29.12,
    displaySize: '6.1"',
    displayTech: 'Super Retina XDR OLED, 60Hz',
    chip: 'A19 (4-core GPU)',
    camera: '48MP Fusion Main · 2x Telephoto',
    battery: 'Up to 26 hrs video playback',
    connector: 'USB-C',
    modem: 'Apple C1X 5G',
    thickness: '7.8 mm',
    weight: '169 g',
    formFactor: 'entry-17e',
    configurableId: 'iphone-17e',
    finishes: [
      { id: 'soft-pink', name: 'Soft Pink', hex: '#F3D8DF', frameHex: '#D9B6BF', accentHex: '#BA909B', isLight: true },
      { id: 'matte-white', name: 'White', hex: '#F4F4F2', frameHex: '#DCDCD8', accentHex: '#B6B6B0', isLight: true },
      { id: 'matte-black', name: 'Black', hex: '#222224', frameHex: '#38383C', accentHex: '#525258' },
    ],
    highlights: ['A19 chip & Apple Intelligence', '256GB · 512GB storage', 'Apple C1X efficiency modem'],
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    tagline: 'Built for Apple Intelligence.',
    era: '2026',
    releaseYear: 2024,
    startingPrice: 799,
    monthlyPrice: 33.29,
    carrierDiscountEligible: true,
    displaySize: '6.1"',
    displayTech: 'Super Retina XDR OLED, 60Hz',
    chip: 'A18 (3nm)',
    camera: '48MP Fusion + 12MP Ultra Wide',
    battery: 'Up to 22 hrs video playback',
    connector: 'USB-C',
    modem: '5G sub-6GHz & mmWave',
    thickness: '7.8 mm',
    weight: '170 g',
    formFactor: 'standard-16',
    configurableId: 'iphone-16',
    finishes: [
      { id: 'ultramarine', name: 'Ultramarine', hex: '#8A9BE8', frameHex: '#6879CE', accentHex: '#4E5EB5' },
      { id: 'teal', name: 'Teal', hex: '#9EC5C4', frameHex: '#76A4A3', accentHex: '#528281', isLight: true },
      { id: 'pink', name: 'Pink', hex: '#F1C6DB', frameHex: '#D99FBC', accentHex: '#BC799A', isLight: true },
      { id: 'white-16', name: 'White', hex: '#F4F4F2', frameHex: '#D8D8D4', accentHex: '#B4B4B0', isLight: true },
      { id: 'black-16', name: 'Black', hex: '#28292D', frameHex: '#3F4045', accentHex: '#5A5C63' },
    ],
    highlights: ['Dedicated Camera Control', '128GB storage tier', '$799 w/ carrier · $829 unlocked'],
  },
];

export const ALL_COMPARE_MODELS: LineupModel[] = [
  {
    ...LINEUP_2026[1],
    id: 'iphone-18-pro-only',
    name: 'iPhone 18 Pro',
    startingPrice: 1199,
    monthlyPrice: 49.95,
    displaySize: '6.3"',
    battery: 'Up to 31 hrs video playback',
    weight: '196 g',
  },
  {
    ...LINEUP_2026[1],
    id: 'iphone-18-pro-max',
    name: 'iPhone 18 Pro Max',
    startingPrice: 1299,
    monthlyPrice: 54.12,
    displaySize: '6.9"',
    battery: 'Up to 35 hrs video playback',
    weight: '224 g',
    configurableId: 'iphone-18-pro-max',
  },
  LINEUP_2026[0], // iPhone Duo
  LINEUP_2026[2], // iPhone Air
  LINEUP_2026[3], // iPhone 17
  LINEUP_2026[4], // iPhone 17e
  LINEUP_2026[5], // iPhone 16
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro (2023)',
    tagline: 'First titanium & USB-C Pro.',
    era: 'Legacy',
    releaseYear: 2023,
    startingPrice: 999,
    displaySize: '6.1"',
    displayTech: 'Super Retina XDR ProMotion OLED',
    chip: 'A17 Pro (3nm)',
    camera: '48MP Main · 3x Telephoto · Ultra Wide',
    battery: 'Up to 23 hrs video playback',
    connector: 'USB-C',
    modem: 'Qualcomm X70 5G',
    thickness: '8.25 mm',
    weight: '187 g',
    formFactor: 'legacy-15pro',
    finishes: [
      { id: 'nat-ti', name: 'Natural Titanium', hex: '#B9B5AC', frameHex: '#949087', accentHex: '#737068', isLight: true },
    ],
    highlights: ['Grade 5 Titanium', 'USB-C 10Gbps', 'Action button'],
  },
  {
    id: 'iphone-12',
    name: 'iPhone 12 (2020)',
    tagline: '5G, MagSafe, and flat edges.',
    era: 'Legacy',
    releaseYear: 2020,
    startingPrice: 799,
    displaySize: '6.1"',
    displayTech: 'Super Retina XDR OLED, 60Hz',
    chip: 'A14 Bionic (5nm)',
    camera: '12MP Dual (Wide + Ultra Wide)',
    battery: 'Up to 17 hrs video playback',
    connector: 'Lightning',
    modem: 'Qualcomm X55 5G',
    thickness: '7.4 mm',
    weight: '164 g',
    formFactor: 'legacy-12',
    finishes: [
      { id: 'pacific', name: 'Blue', hex: '#26476D', frameHex: '#1D3756', accentHex: '#3E6594' },
    ],
    highlights: ['MagSafe magnetic ring', 'First 5G iPhone', 'Ceramic Shield'],
  },
  {
    id: 'iphone-x',
    name: 'iPhone X (2017)',
    tagline: 'All-screen OLED & Face ID.',
    era: 'Legacy',
    releaseYear: 2017,
    startingPrice: 999,
    displaySize: '5.8"',
    displayTech: 'Super Retina HD OLED, 60Hz',
    chip: 'A11 Bionic (10nm)',
    camera: '12MP Dual vertical OIS',
    battery: 'Up to 13 hrs video playback',
    connector: 'Lightning',
    modem: '4G LTE Advanced',
    thickness: '7.7 mm',
    weight: '174 g',
    formFactor: 'legacy-x',
    finishes: [
      { id: 'silver-x', name: 'Silver', hex: '#EAEAEA', frameHex: '#C7C9CC', accentHex: '#9FA3A8', isLight: true },
    ],
    highlights: ['Removed Home button', 'TrueDepth Face ID', 'First OLED iPhone'],
  },
  {
    id: 'iphone-5s',
    name: 'iPhone 5s (2013)',
    tagline: 'Touch ID & 64-bit mobile silicon.',
    era: 'Legacy',
    releaseYear: 2013,
    startingPrice: 649,
    displaySize: '4.0"',
    displayTech: 'Retina IPS LCD (326 ppi)',
    chip: 'A7 (64-bit, 28nm)',
    camera: '8MP iSight · True Tone flash',
    battery: 'Up to 10 hrs video playback',
    connector: 'Lightning',
    modem: '4G LTE',
    thickness: '7.6 mm',
    weight: '112 g',
    formFactor: 'legacy-5s',
    finishes: [
      { id: 'champagne', name: 'Gold', hex: '#E4D2BA', frameHex: '#C9B193', accentHex: '#A78D6D', isLight: true },
    ],
    highlights: ['Touch ID fingerprint sensor', 'First 64-bit smartphone chip', 'Slow-motion 120fps'],
  },
  {
    id: 'iphone-4',
    name: 'iPhone 4 (2010)',
    tagline: 'Retina display in glass & steel.',
    era: 'Legacy',
    releaseYear: 2010,
    startingPrice: 599,
    displaySize: '3.5"',
    displayTech: 'Retina IPS LCD (326 ppi)',
    chip: 'A4 (45nm)',
    camera: '5MP Rear + VGA FaceTime front',
    battery: 'Up to 10 hrs video playback',
    connector: '30-pin',
    modem: '3G HSPA',
    thickness: '9.3 mm',
    weight: '137 g',
    formFactor: 'legacy-4',
    finishes: [
      { id: 'steel-black', name: 'Black', hex: '#1B1B1D', frameHex: '#9DA1A7', accentHex: '#50535A' },
    ],
    highlights: ['First Retina display', 'Stainless steel band', 'FaceTime video calling'],
  },
  {
    id: 'iphone-2007',
    name: 'Original iPhone (2007)',
    tagline: 'Multi-touch reinvented the phone.',
    era: 'Legacy',
    releaseYear: 2007,
    startingPrice: 499,
    displaySize: '3.5"',
    displayTech: 'HVGA LCD (163 ppi)',
    chip: 'Samsung S5L8900 (90nm)',
    camera: '2MP Fixed-focus (No video)',
    battery: 'Up to 7 hrs video playback',
    connector: '30-pin',
    modem: '2G EDGE',
    thickness: '11.6 mm',
    weight: '135 g',
    formFactor: 'legacy-2007',
    finishes: [
      { id: 'aluminum-2007', name: 'Silver / Black', hex: '#C2C4C8', frameHex: '#8E9197', accentHex: '#202124', isLight: true },
    ],
    highlights: ['3.5" Multi-Touch glass', 'iPhone OS 1.0', 'Visual Voicemail'],
  },
];

export type TimelineCategory = 'All Eras' | 'Display & Design' | 'Camera Evolution' | 'Silicon & Connectivity';

export interface HistoryMilestone {
  id: string;
  years: string;
  title: string;
  models: string;
  category: Exclude<TimelineCategory, 'All Eras'>;
  summary: string;
  breakthroughs: string[];
  screenSpec: string;
  chipSpec: string;
  formFactor: DeviceFormFactor;
  finishHex: string;
}

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    id: 'era-2007',
    years: '2007',
    title: 'The Multi-Touch Paradigm Shift',
    models: 'Original iPhone',
    category: 'Display & Design',
    summary: 'Replaced physical keyboards with a 3.5-inch capacitive glass Multi-Touch screen, iPhone OS 1.0, and desktop-class Safari.',
    breakthroughs: ['3.5" Multi-Touch display', 'iPhone OS 1.0 & pinch-to-zoom', 'Aluminum & black polymer back with 30-pin dock'],
    screenSpec: '3.5" · 163 ppi LCD',
    chipSpec: '412 MHz ARM11 · 2G EDGE',
    formFactor: 'legacy-2007',
    finishHex: '#C2C4C8',
  },
  {
    id: 'era-2008-2010',
    years: '2008–2010',
    title: 'App Store & Retina Precision',
    models: 'iPhone 3G · iPhone 4',
    category: 'Display & Design',
    summary: 'The App Store unlocked mobile software in 2008, while iPhone 4 introduced the 326 ppi Retina display, FaceTime, and surgical stainless steel.',
    breakthroughs: ['App Store ecosystem debut (2008)', '326 ppi Retina IPS display', 'Aluminosilicate glass & stainless steel frame'],
    screenSpec: '3.5" · 326 ppi Retina',
    chipSpec: 'Apple A4 · 3G & FaceTime',
    formFactor: 'legacy-4',
    finishHex: '#1B1B1D',
  },
  {
    id: 'era-2011-2013',
    years: '2011–2013',
    title: 'Siri, Lightning & 64-Bit Silicon',
    models: 'iPhone 4S · iPhone 5 · iPhone 5s',
    category: 'Silicon & Connectivity',
    summary: 'Voice intelligence arrived with Siri, iPhone 5 brought reversible Lightning and 4G LTE, and iPhone 5s pioneered Touch ID and 64-bit A7 silicon.',
    breakthroughs: ['Siri voice assistant (4S)', '4" widescreen, Lightning & LTE (5)', 'Touch ID & 64-bit A7 chip (5s)'],
    screenSpec: '4.0" · 16:9 Retina',
    chipSpec: 'Apple A7 64-bit · LTE',
    formFactor: 'legacy-5s',
    finishHex: '#E4D2BA',
  },
  {
    id: 'era-2014-2017',
    years: '2014–2017',
    title: 'Larger Canvases & Edge-to-Edge OLED',
    models: 'iPhone 6 / 6 Plus · iPhone X',
    category: 'Display & Design',
    summary: 'iPhone 6 scaled screens and debuted Apple Pay; in 2017, iPhone X eliminated the Home button for an edge-to-edge OLED display and TrueDepth Face ID.',
    breakthroughs: ['4.7" / 5.5" displays & Apple Pay', '5.8" edge-to-edge Super Retina OLED', 'TrueDepth Face ID & gesture navigation'],
    screenSpec: '5.8" · Edge-to-Edge OLED',
    chipSpec: 'A11 Bionic Neural Engine',
    formFactor: 'legacy-x',
    finishHex: '#EAEAEA',
  },
  {
    id: 'era-2020-2024',
    years: '2020–2024',
    title: '5G, Titanium, USB-C & Computational Optics',
    models: 'iPhone 12 · 14 Pro · 15 Pro · 16',
    category: 'Camera Evolution',
    summary: 'MagSafe and 5G arrived with iPhone 12, Dynamic Island and 48MP sensors in 14 Pro, Grade 5 Titanium and USB-C in 15 Pro, and Camera Control in iPhone 16.',
    breakthroughs: ['5G & MagSafe accessories (12)', 'Dynamic Island & 48MP quad-pixel (14 Pro)', 'Grade 5 Titanium & USB-C (15 Pro) + Camera Control (16)'],
    screenSpec: '6.1"–6.9" · ProMotion 120Hz',
    chipSpec: 'A17 Pro / A18 · USB-C',
    formFactor: 'legacy-15pro',
    finishHex: '#B9B5AC',
  },
  {
    id: 'era-2025-2026',
    years: '2025–2026',
    title: '2nm Silicon, Variable Aperture & The Foldable Era',
    models: 'iPhone Air · iPhone 18 Pro · iPhone Duo',
    category: 'Camera Evolution',
    summary: 'iPhone Air distilled hardware to 5.6mm with A19 Pro. In 2026, iPhone 18 Pro debuts the 2nm A20 Pro, C2 modem, and mechanical variable aperture—alongside the foldable iPhone Duo.',
    breakthroughs: ['5.6mm ultra-thin iPhone Air (A19 Pro)', 'A20 Pro 2nm, C2 modem & f/1.4–f/4.0 variable aperture', 'iPhone Duo 7.9" zero-gap foldable canvas'],
    screenSpec: '6.3"–7.9" · Under-display & Foldable',
    chipSpec: 'A20 Pro 2nm · Apple C2 Modem',
    formFactor: 'pro-18',
    finishHex: '#632635',
  },
];

export interface EvolutionFrame {
  year: number;
  label: string;
  screenInches: string;
  bezelDesc: string;
  cameraDesc: string;
  authDesc: string;
  portDesc: string;
  scaleFactor: number;
  bezelPx: number;
  hasHomeButton: boolean;
  hasTouchIdRing: boolean;
  topCutout: 'none' | 'notch' | 'island' | 'under-display';
  cameraStyle: 'single-small' | 'dual-vert' | 'dual-diag' | 'triple-pro' | 'foldable';
  bodyColor: string;
  isFoldable?: boolean;
}

export const EVOLUTION_FRAMES: EvolutionFrame[] = [
  {
    year: 2007,
    label: 'Original iPhone',
    screenInches: '3.5"',
    bezelDesc: 'Thick 14mm top/bottom bezels',
    cameraDesc: '2MP single fixed-focus lens',
    authDesc: 'Mechanical Home button',
    portDesc: '30-pin dock',
    scaleFactor: 0.66,
    bezelPx: 18,
    hasHomeButton: true,
    hasTouchIdRing: false,
    topCutout: 'none',
    cameraStyle: 'single-small',
    bodyColor: '#B5B8BE',
  },
  {
    year: 2010,
    label: 'iPhone 4',
    screenInches: '3.5" Retina',
    bezelDesc: 'Glass-and-steel Retina bezel',
    cameraDesc: '5MP + LED flash + front VGA',
    authDesc: 'Concave Home button',
    portDesc: '30-pin dock',
    scaleFactor: 0.67,
    bezelPx: 17,
    hasHomeButton: true,
    hasTouchIdRing: false,
    topCutout: 'none',
    cameraStyle: 'single-small',
    bodyColor: '#232428',
  },
  {
    year: 2013,
    label: 'iPhone 5s',
    screenInches: '4.0" Retina',
    bezelDesc: 'Taller 16:9 chamfered frame',
    cameraDesc: '8MP iSight + True Tone flash',
    authDesc: 'Sapphire Touch ID ring',
    portDesc: 'Lightning',
    scaleFactor: 0.73,
    bezelPx: 14,
    hasHomeButton: true,
    hasTouchIdRing: true,
    topCutout: 'none',
    cameraStyle: 'single-small',
    bodyColor: '#DFCDAE',
  },
  {
    year: 2017,
    label: 'iPhone X',
    screenInches: '5.8" OLED',
    bezelDesc: 'Edge-to-edge OLED + notch',
    cameraDesc: '12MP vertical dual OIS',
    authDesc: 'TrueDepth Face ID',
    portDesc: 'Lightning',
    scaleFactor: 0.84,
    bezelPx: 5,
    hasHomeButton: false,
    hasTouchIdRing: false,
    topCutout: 'notch',
    cameraStyle: 'dual-vert',
    bodyColor: '#E5E6E8',
  },
  {
    year: 2022,
    label: 'iPhone 14 Pro',
    screenInches: '6.1" ProMotion',
    bezelDesc: 'Dynamic Island interactive pill',
    cameraDesc: '48MP Triple Pro array',
    authDesc: 'Face ID in Dynamic Island',
    portDesc: 'Lightning',
    scaleFactor: 0.89,
    bezelPx: 4,
    hasHomeButton: false,
    hasTouchIdRing: false,
    topCutout: 'island',
    cameraStyle: 'triple-pro',
    bodyColor: '#483D58',
  },
  {
    year: 2024,
    label: 'iPhone 16 Pro',
    screenInches: '6.3" ProMotion',
    bezelDesc: 'Ultra-thin 1.15mm borders',
    cameraDesc: '48MP Fusion + 5x Tetraprism',
    authDesc: 'Face ID + Camera Control',
    portDesc: 'USB-C',
    scaleFactor: 0.93,
    bezelPx: 3,
    hasHomeButton: false,
    hasTouchIdRing: false,
    topCutout: 'island',
    cameraStyle: 'triple-pro',
    bodyColor: '#C2B19F',
  },
  {
    year: 2026,
    label: 'iPhone 18 Pro Max',
    screenInches: '6.9" Full-Screen',
    bezelDesc: 'Under-display Face ID · 0.9mm border',
    cameraDesc: 'f/1.4–f/4.0 Variable Aperture Pro',
    authDesc: 'Invisible Under-Display Face ID',
    portDesc: 'USB-C 40Gbps',
    scaleFactor: 1.0,
    bezelPx: 2,
    hasHomeButton: false,
    hasTouchIdRing: false,
    topCutout: 'under-display',
    cameraStyle: 'triple-pro',
    bodyColor: '#632635',
  },
  {
    year: 2026.5,
    label: 'iPhone Duo (Unfolded)',
    screenInches: '7.9" Foldable',
    bezelDesc: 'Book-style zero-gap titanium hinge',
    cameraDesc: 'Dual 48MP Pro Fusion',
    authDesc: 'Dual Face ID (Cover + Inner)',
    portDesc: 'USB-C 40Gbps',
    scaleFactor: 1.0,
    bezelPx: 2,
    hasHomeButton: false,
    hasTouchIdRing: false,
    topCutout: 'under-display',
    cameraStyle: 'foldable',
    bodyColor: '#1B202C',
    isFoldable: true,
  },
];

export interface ConfigurableModel {
  id: ConfigurableModelId;
  name: string;
  subtitle: string;
  display: string;
  basePrice: number; // Apple.com US base retail price (with carrier activation where applicable)
  unlockedCarrierDelta?: number; // +$30 on iPhone 17 and iPhone 16 when "Connect to any carrier later" is chosen
  tierGroup: 'flagship' | 'lineup';
  formFactor: DeviceFormFactor;
  finishes: FinishOption[];
  storageOptions: StorageOption[];
}

export const CONFIGURABLE_MODELS: ConfigurableModel[] = [
  {
    id: 'iphone-18-pro',
    name: 'iPhone 18 Pro',
    subtitle: '6.3-inch display · A20 Pro 2nm · Variable Aperture',
    display: '6.3"',
    basePrice: 1199,
    tierGroup: 'flagship',
    formFactor: 'pro-18',
    finishes: LINEUP_2026[1].finishes,
    storageOptions: [
      { capacity: '256GB', priceDelta: 0, note: 'Starting capacity · $1,199' },
      { capacity: '512GB', priceDelta: 200, note: '4K ProRes & large photo libraries · $1,399' },
      { capacity: '1TB', priceDelta: 600, note: 'Studio Log video & RAW workflows · $1,799' },
      { capacity: '2TB', priceDelta: 1200, note: 'Maximum mobile archive · $2,399' },
    ],
  },
  {
    id: 'iphone-18-pro-max',
    name: 'iPhone 18 Pro Max',
    subtitle: '6.9-inch display · Longest battery · Variable Aperture',
    display: '6.9"',
    basePrice: 1299,
    tierGroup: 'flagship',
    formFactor: 'pro-18',
    finishes: LINEUP_2026[1].finishes,
    storageOptions: [
      { capacity: '256GB', priceDelta: 0, note: 'Starting capacity · $1,299' },
      { capacity: '512GB', priceDelta: 200, note: '4K ProRes & large photo libraries · $1,499' },
      { capacity: '1TB', priceDelta: 600, note: 'Studio Log video & RAW workflows · $1,899' },
      { capacity: '2TB', priceDelta: 1200, note: 'Maximum mobile archive · $2,499' },
    ],
  },
  {
    id: 'iphone-duo',
    name: 'iPhone Duo',
    subtitle: '7.9-inch foldable OLED · 6.2-inch cover · Titanium hinge',
    display: '7.9" Unfolded',
    basePrice: 1999,
    tierGroup: 'flagship',
    formFactor: 'duo',
    finishes: LINEUP_2026[0].finishes,
    storageOptions: [
      { capacity: '256GB', priceDelta: 0, note: 'Starting capacity · $1,999' },
      { capacity: '512GB', priceDelta: 200, note: 'Multitasking & creative canvas · $2,199' },
      { capacity: '1TB', priceDelta: 600, note: 'Desktop-class media projects · $2,599' },
      { capacity: '2TB', priceDelta: 1200, note: 'Maximum mobile archive · $3,199' },
    ],
  },
  {
    id: 'iphone-air',
    name: 'iPhone Air',
    subtitle: '6.5-inch ProMotion · A19 Pro · 5.6mm ultra-thin titanium',
    display: '6.5"',
    basePrice: 1099,
    tierGroup: 'lineup',
    formFactor: 'air',
    finishes: LINEUP_2026[2].finishes,
    storageOptions: [
      { capacity: '256GB', priceDelta: 0, note: 'Starting capacity · $1,099' },
      { capacity: '512GB', priceDelta: 200, note: 'Expanded photo & video · $1,299' },
      { capacity: '1TB', priceDelta: 600, note: 'Max Air capacity · $1,699' },
    ],
  },
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    subtitle: '6.3-inch 120Hz ProMotion · A19 · Dual 48MP Fusion',
    display: '6.3"',
    basePrice: 899,
    unlockedCarrierDelta: 30,
    tierGroup: 'lineup',
    formFactor: 'standard-17',
    finishes: LINEUP_2026[3].finishes,
    storageOptions: [
      { capacity: '256GB', priceDelta: 0, note: 'Starting capacity · From $899' },
      { capacity: '512GB', priceDelta: 200, note: 'Double storage · From $1,099' },
    ],
  },
  {
    id: 'iphone-17e',
    name: 'iPhone 17e',
    subtitle: '6.1-inch OLED · A19 (4-core GPU) · 48MP Fusion',
    display: '6.1"',
    basePrice: 699,
    tierGroup: 'lineup',
    formFactor: 'entry-17e',
    finishes: LINEUP_2026[4].finishes,
    storageOptions: [
      { capacity: '256GB', priceDelta: 0, note: 'Starting capacity · $699' },
      { capacity: '512GB', priceDelta: 200, note: 'Double storage · $899' },
    ],
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    subtitle: '6.1-inch OLED · A18 · Camera Control',
    display: '6.1"',
    basePrice: 799,
    unlockedCarrierDelta: 30,
    tierGroup: 'lineup',
    formFactor: 'standard-16',
    finishes: LINEUP_2026[5].finishes,
    storageOptions: [
      { capacity: '128GB', priceDelta: 0, note: 'Standard capacity · From $799' },
    ],
  },
];

export interface TradeInOption {
  id: string;
  label: string;
  credit: number;
}

export const TRADE_IN_OPTIONS: TradeInOption[] = [
  { id: 'none', label: 'No trade-in', credit: 0 },
  { id: '17-pro-max', label: 'iPhone 17 Pro Max', credit: 750 },
  { id: '17-pro', label: 'iPhone 17 Pro', credit: 660 },
  { id: '16-pro-max', label: 'iPhone 16 Pro Max', credit: 580 },
  { id: '16-pro', label: 'iPhone 16 Pro', credit: 510 },
  { id: '15-pro', label: 'iPhone 15 Pro / Pro Max', credit: 450 },
  { id: '14-series', label: 'iPhone 14 series', credit: 280 },
  { id: '13-older', label: 'iPhone 13 or older', credit: 180 },
];

export interface CarrierOption {
  id: 'unlocked' | 'att' | 'tmobile' | 'verizon';
  name: string;
  detail: string;
}

export const CARRIERS: CarrierOption[] = [
  { id: 'unlocked', name: 'Connect to any carrier later', detail: 'SIM-free · Unlocked for worldwide eSIM' },
  { id: 'att', name: 'AT&T', detail: 'Pre-activated with dual eSIM' },
  { id: 'tmobile', name: 'T-Mobile', detail: 'Pre-activated with 5G Ultra Capacity eSIM' },
  { id: 'verizon', name: 'Verizon', detail: 'Pre-activated with 5G Ultra Wideband eSIM' },
];

export type PaymentPlan = 'one-time' | 'installments' | 'upgrade-lease';
