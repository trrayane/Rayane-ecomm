// Seeds the initial catalog into data.json if empty.
// Called once when the server starts.

import { db } from './db.js';

// Public Unsplash CDN images — free for commercial use, no attribution required.
// Hosted on Unsplash's CDN so they're fast and reliable.
const U = (id, w = 1000) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

// Curated photos per product slug — the admin can replace them via the UI.
const PHOTO_MAP = {
  'arc-75-aluminum':       [U('1587829741301-dc798b83add3'), U('1595044426077-d36d9236d54a')],
  'glyph-65-low':          [U('1618384887929-16ec33fab9ef'), U('1561112078-7d24e04c3407')],
  'tank-tkl-coal':         [U('1595044426077-d36d9236d54a'), U('1561112078-7d24e04c3407')],
  'vector-pro-wireless':   [U('1527814050087-3793815479db'), U('1615663245857-ac93bb7c39e7')],
  'office-silent-wave':    [U('1615663245857-ac93bb7c39e7'), U('1527814050087-3793815479db')],
  'ergo-vertical':         [U('1563770660941-20978e870e26'), U('1572569511254-d8f925fe2cbb')],
  'shell-pro-wireless':    [U('1505740420928-5e560c06d30e'), U('1546435770-a3e426bf472b')],
  'studio-monitor-50':     [U('1583394838336-acd977736f90'), U('1505740420928-5e560c06d30e')],
  'studio-4k-oled-32':     [U('1527443224154-c4a3942d3acf'), U('1593640408182-31c70c8268f5')],
  'ultrawide-34':          [U('1593640408182-31c70c8268f5'), U('1527443224154-c4a3942d3acf')],
  'broadcast-xlr':         [U('1590602847861-f357a9332bbc'), U('1607454039524-c2c2ad8ba98b')],
  'usb-condenser':         [U('1620283085439-39620a1e21c4'), U('1590602847861-f357a9332bbc')],
  'desk-mat-xl':           [U('1551817958-d9d86fb29431'), U('1581291518857-4e27b48ff24e')],
  'webcam-4k-ai':          [U('1587145820266-a5951ee6f620')],
  'usbc-hub-9in1':         [U('1625948515291-69613efd103f')],
};

// Generic fallback bucket by category for products not in the map above.
const FALLBACK_BY_CATEGORY = {
  keyboards:   [U('1587829741301-dc798b83add3')],
  mice:        [U('1527814050087-3793815479db')],
  audio:       [U('1505740420928-5e560c06d30e')],
  monitors:    [U('1527443224154-c4a3942d3acf')],
  microphones: [U('1590602847861-f357a9332bbc')],
  mousepads:   [U('1551817958-d9d86fb29431')],
  webcams:     [U('1587145820266-a5951ee6f620')],
  accessories: [U('1625948515291-69613efd103f')],
};

function photosFor(product) {
  return PHOTO_MAP[product.slug] || FALLBACK_BY_CATEGORY[product.category] || [];
}

const CATEGORIES = [
  { slug: 'keyboards',   name: 'Claviers',         short: 'Claviers' },
  { slug: 'mice',        name: 'Souris',           short: 'Souris' },
  { slug: 'audio',       name: 'Audio',            short: 'Audio' },
  { slug: 'monitors',    name: 'Écrans',           short: 'Écrans' },
  { slug: 'microphones', name: 'Microphones',      short: 'Micros' },
  { slug: 'mousepads',   name: 'Tapis & Deskmats', short: 'Tapis' },
  { slug: 'webcams',     name: 'Webcams',          short: 'Webcams' },
  { slug: 'accessories', name: 'Accessoires',      short: 'Accessoires' },
];

const PRODUCTS = [
  {
    slug: 'arc-75-aluminum', name: 'Arc 75 Aluminum', brand: 'Rayane Labs', category: 'keyboards', sil: 'keyboard',
    price: 38900, tagline: '75% • HOT-SWAP', color: '#1a1f29', color2: '#5a8dff',
    desc: "Clavier 75% en aluminium CNC. Switches hot-swappables, gasket-mount double, profil OEM PBT double-shot.",
    colors: ['#1a1f29', '#cdd3dc', '#0c0f15'], sizes: ['ANSI', 'ISO FR'],
    tags: ['new', 'best'], chips: ['Hot-swap', 'Wireless', 'RGB', 'Aluminum'],
    specs: [['Format', '75% (82 touches)'], ['Switches', 'Gateron Jupiter Brown'], ['Connectivité', '2.4 GHz / BT 5.1'], ['Batterie', '200h'], ['Poids', '1.32 kg']],
  },
  {
    slug: 'glyph-65-low', name: 'Glyph 65 Low-Profile', brand: 'Rayane Labs', category: 'keyboards', sil: 'keyboard',
    price: 24900, tagline: '65% • LOW-PROFILE', color: '#e8eaee', color2: '#2461ff',
    desc: "Clavier compact 65% au profil bas. Idéal pour la productivité et les déplacements.",
    colors: ['#e8eaee', '#1a1f29'], sizes: ['ANSI'], tags: ['new'],
    chips: ['Low-profile', 'Wireless', 'Multi-device'],
    specs: [['Format', '65% (68 touches)'], ['Switches', 'Kailh Choc V2 Red'], ['Profil', 'Low-profile'], ['Batterie', '4 mois']],
  },
  {
    slug: 'tank-tkl-coal', name: 'Tank TKL Coal', brand: 'Rayane Labs', category: 'keyboards', sil: 'keyboard',
    price: 19900, tagline: 'TKL • TENKEYLESS', color: '#0c0f15', color2: '#ff7a52',
    desc: "Clavier mécanique TKL — robuste, sans pavé numérique. Pour la frappe lourde et le gaming.",
    colors: ['#0c0f15', '#1a1f29'], sizes: ['ANSI', 'ISO FR'], tags: ['best'],
    chips: ['Wired', '8K Hz', 'Onboard memory', 'Gaming'],
    specs: [['Format', 'TKL (87 touches)'], ['Switches', 'Cherry MX Speed Silver'], ['Polling', '8000 Hz'], ['Cable', 'USB-C paracord']],
  },
  {
    slug: 'vector-pro-wireless', name: 'Vector Pro Wireless', brand: 'Rayane Labs', category: 'mice', sil: 'mouse',
    price: 12900, tagline: 'GAMING • 26K DPI', color: '#0c0f15', color2: '#5a8dff',
    desc: "Souris gaming ultra-légère. Capteur PixArt PAW3950, 26000 DPI, switches optiques 100M clics.",
    colors: ['#0c0f15', '#e8eaee'], sizes: ['Unique — 121g'], tags: ['new', 'best'],
    chips: ['Wireless', '8K Hz', '55g', 'Gaming'],
    specs: [['Capteur', 'PixArt PAW3950'], ['DPI', '100 - 26 000'], ['Polling', '8000 Hz'], ['Batterie', '90 h'], ['Poids', '55 g']],
  },
  {
    slug: 'office-silent-wave', name: 'Silent Wave Office', brand: 'Rayane Labs', category: 'mice', sil: 'mouse',
    price: 5900, tagline: 'SILENT • PRODUCTIVITY', color: '#cdd3dc', color2: '#0c0f15',
    desc: "Souris bureau silencieuse, BT multi-device. Switches Omron silencieux, scroll magnétique.",
    colors: ['#cdd3dc', '#0c0f15', '#5a8dff'], sizes: ['Unique — 92g'], tags: ['best'],
    chips: ['Silent', 'Multi-device', 'MagScroll'],
    specs: [['DPI', '200 - 4 000'], ['Switches', 'Omron silencieux'], ['Scroll', 'MagSpeed'], ['Batterie', '70 jours']],
  },
  {
    slug: 'ergo-vertical', name: 'Vertical Ergo MX', brand: 'Rayane Labs', category: 'mice', sil: 'mouse',
    price: 8900, tagline: 'VERTICAL • ERGO', color: '#2a2f3a', color2: '#34d399',
    desc: "Souris verticale 57°. Réduit la pression sur l'avant-bras.",
    colors: ['#2a2f3a', '#0c0f15'], sizes: ['M', 'L'], tags: [],
    chips: ['Ergonomic', 'Wireless', '6 buttons'],
    specs: [['Angle', '57° vertical'], ['DPI', '400 - 4 000'], ['Connectivité', 'BT / 2.4 GHz']],
  },
  {
    slug: 'shell-pro-wireless', name: 'Shell Pro Wireless', brand: 'Rayane Audio', category: 'audio', sil: 'headset',
    price: 24900, tagline: 'ANC • HI-RES', color: '#0c0f15', color2: '#5a8dff',
    desc: "Casque sans-fil à réduction de bruit active adaptative. Drivers 40mm dynamiques. LDAC.",
    colors: ['#0c0f15', '#e8eaee', '#7a1e1e'], sizes: ['Unique'], tags: ['new', 'best'],
    chips: ['ANC', 'Hi-Res', 'LDAC', '50h'],
    specs: [['Drivers', '40 mm'], ['ANC', '-30 dB'], ['Bluetooth', '5.3 LDAC'], ['Autonomie', '50h'], ['Poids', '254 g']],
  },
  {
    slug: 'studio-monitor-50', name: 'Studio Monitor 50', brand: 'Rayane Audio', category: 'audio', sil: 'headset',
    price: 18900, tagline: 'OPEN-BACK • REFERENCE', color: '#2a2f3a', color2: '#cdd3dc',
    desc: "Casque ouvert de référence pour mixage et écoute critique. Réponse plate, soundstage large.",
    colors: ['#2a2f3a', '#0c0f15'], sizes: ['Unique'], tags: ['best'],
    chips: ['Open-back', 'Studio', 'Hi-Fi'],
    specs: [['Type', 'Open-back'], ['Drivers', '50 mm'], ['Impédance', '64 Ω'], ['Câble', 'Détachable']],
  },
  {
    slug: 'studio-4k-oled-32', name: 'Studio 4K OLED 32"', brand: 'Rayane Display', category: 'monitors', sil: 'monitor',
    price: 189900, tagline: '4K • 240Hz • OLED', color: '#0c0f15', color2: '#5a8dff',
    desc: "Écran 4K OLED 32 pouces — 240Hz, HDR10, couvre 99% DCI-P3.",
    colors: ['#0c0f15'], sizes: ['32"'], tags: ['new', 'best'],
    chips: ['OLED', '4K', '240Hz', 'HDR'],
    specs: [['Diagonale', '32 pouces'], ['Résolution', '3840 × 2160'], ['Dalle', 'QD-OLED'], ['Rafraîchissement', '240 Hz']],
  },
  {
    slug: 'ultrawide-34', name: 'Ultrawide Curve 34"', brand: 'Rayane Display', category: 'monitors', sil: 'monitor',
    price: 124900, tagline: 'ULTRAWIDE • 175Hz', color: '#1a1f29', color2: '#34d399',
    desc: "Ultrawide 34\" incurvé 1500R. WQHD 175Hz.",
    colors: ['#1a1f29'], sizes: ['34"'], tags: ['new'],
    chips: ['Ultrawide', '175Hz', 'Curved'],
    specs: [['Diagonale', '34 pouces'], ['Résolution', '3440 × 1440'], ['Courbure', '1500R'], ['Rafraîchissement', '175 Hz']],
  },
  {
    slug: 'broadcast-xlr', name: 'Broadcast XLR', brand: 'Rayane Audio', category: 'microphones', sil: 'mic',
    price: 22900, tagline: 'XLR • PODCAST', color: '#2a2f3a', color2: '#5a8dff',
    desc: "Micro dynamique cardioïde XLR. Pour podcast, voix-off, streaming pro.",
    colors: ['#2a2f3a', '#0c0f15'], sizes: ['Unique'], tags: ['new'],
    chips: ['XLR', 'Cardioid', 'Broadcast'],
    specs: [['Type', 'Dynamique cardioïde'], ['Fréquence', '30 Hz - 20 kHz']],
  },
  {
    slug: 'usb-condenser', name: 'USB Condenser Studio', brand: 'Rayane Audio', category: 'microphones', sil: 'mic',
    price: 12900, tagline: 'USB-C • PLUG & PLAY', color: '#cdd3dc', color2: '#0c0f15',
    desc: "Micro condensateur USB-C. 4 modes (cardioïde, omni, stéréo, bidirectionnel).",
    colors: ['#cdd3dc', '#0c0f15'], sizes: ['Unique'], tags: ['best'],
    chips: ['USB-C', '4 patterns', 'Studio'],
    specs: [['Type', 'Condensateur 14mm'], ['Échantillonnage', '24-bit / 192 kHz']],
  },
  {
    slug: 'desk-mat-xl', name: 'Desk Mat XL', brand: 'Rayane Labs', category: 'mousepads', sil: 'mousepad',
    price: 4900, tagline: 'XL • DESKMAT', color: '#2a2f3a', color2: '#5a8dff',
    desc: "Deskmat néoprène, surface tissée fine pour glisse contrôlée.",
    colors: ['#2a2f3a', '#0c0f15', '#cdd3dc'], sizes: ['M (60×30)', 'L (90×40)', 'XL (120×60)'], tags: [],
    chips: ['XL', 'Stitched', 'Cloth'],
    specs: [['Dimensions', '120 × 60 cm'], ['Épaisseur', '4 mm']],
  },
  {
    slug: 'webcam-4k-ai', name: 'Webcam 4K AI', brand: 'Rayane Labs', category: 'webcams', sil: 'webcam',
    price: 16900, tagline: '4K • AI FRAMING', color: '#0c0f15', color2: '#34d399',
    desc: "Webcam 4K avec AI auto-cadrage et correction d'éclairage.",
    colors: ['#0c0f15'], sizes: ['Unique'], tags: ['new'],
    chips: ['4K', 'AI', 'Privacy shutter'],
    specs: [['Résolution', '4K @ 30 fps'], ['Capteur', 'Sony Starvis']],
  },
  {
    slug: 'usbc-hub-9in1', name: 'Hub USB-C 9-en-1', brand: 'Rayane Labs', category: 'accessories', sil: 'hub',
    price: 7900, tagline: '9-PORT • 100W PD', color: '#1a1f29', color2: '#5a8dff',
    desc: "Hub USB-C 9-en-1. HDMI 4K60, 2× USB-A 3.0, USB-C data, SD/MicroSD, RJ45, jack, PD 100W.",
    colors: ['#1a1f29', '#cdd3dc'], sizes: ['Unique'], tags: ['best'],
    chips: ['9-in-1', '100W PD', '4K HDMI'],
    specs: [['Ports', 'HDMI 4K60, USB-A ×2, USB-C, SD'], ['Power Delivery', '100W']],
  },
];

export function seedIfEmpty() {
  const data = db.read();
  let changed = false;

  if (!data.categories || data.categories.length === 0) {
    data.categories = CATEGORIES;
    changed = true;
    console.log('[seed] Inserted', CATEGORIES.length, 'categories');
  }
  if (!data.products || data.products.length === 0) {
    data.products = PRODUCTS.map((p, i) => ({
      id: db.uuid(),
      ...p,
      stock: i === 0 ? 3 : i === 4 ? 0 : 10 + ((i * 7) % 40),
      images: photosFor(p),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));
    changed = true;
    console.log('[seed] Inserted', PRODUCTS.length, 'products with photos');
  } else {
    // Migration: add fields to existing products if missing (or empty images)
    let migrated = 0;
    data.products = data.products.map((p, i) => {
      const patch = {};
      if (p.stock == null) patch.stock = 10 + ((i * 7) % 40);
      if (!Array.isArray(p.images) || p.images.length === 0) {
        const photos = photosFor(p);
        if (photos.length > 0) patch.images = photos;
        else if (!Array.isArray(p.images)) patch.images = [];
      }
      if (Object.keys(patch).length > 0) migrated++;
      return { ...p, ...patch };
    });
    if (migrated > 0) {
      changed = true;
      console.log('[migrate]', migrated, 'products updated (stock/photos)');
    }
  }

  if (changed) db.write(data);
}
