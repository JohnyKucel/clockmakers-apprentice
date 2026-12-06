export const VIEW = { width: 1280, height: 720 };
export const SCENE_BOTTOM = 592;
export const DIALOGUE_TOP = 598;
export const DIALOGUE_BOTTOM = 656;
export const INVENTORY_TOP = 660;
export const INVENTORY_BOTTOM = 716;

export const PALETTE = {
  nightSkyTop: '#101736',
  nightSkyBottom: '#2c3a6e',
  moon: '#f6ead0',
  woodDark: '#4a3220',
  wood: '#6b4a2c',
  woodLight: '#8a6238',
  brass: '#d9a441',
  brassDark: '#a67c2e',
  teal: '#2e7f7a',
  cream: '#f3e6c8',
  ink: '#1c1710',
  panel: 'rgba(16, 14, 26, 0.88)',
  gold: '#e8b64c',
  red: '#b8442e',
  purple: '#6d4a8a',
};

export const ITEMS = {
  'small-key': { name: 'Small Brass Key', short: 'Small Key' },
  'brass-gear': { name: 'Brass Gear', short: 'Brass Gear' },
  'pocket-watch': { name: 'Pocket Watch', short: 'Pocket Watch' },
  'winding-key': { name: 'Winding Key', short: 'Winding Key' },
  'moon-oil': { name: 'Moon-Oil', short: 'Moon-Oil' },
};

export const ITEM_ORDER = ['small-key', 'brass-gear', 'pocket-watch', 'winding-key', 'moon-oil'];

export function freshState() {
  return {
    scene: 'workshop',
    flags: {
      metBram: false,
      gotSmallKey: false,
      drawerOpen: false,
      gotGear: false,
      gotWatch: false,
      gotWindingKey: false,
      metMaren: false,
      tradedWatch: false,
      gotOil: false,
      towerUnlocked: false,
      gearInstalled: false,
      oiled: false,
      wound: false,
      won: false,
    },
    inventory: [],
    selected: null,
    dialogue: null,
    hover: null,
    mouse: { x: -1, y: -1 },
    shot: false,
  };
}
