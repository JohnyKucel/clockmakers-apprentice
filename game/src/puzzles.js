import { say, bramLine, marenLine } from './dialogue.js';
import { hasItem, addItem, removeItem } from './inventory.js';

function useResult(sound, line) {
  return { sound, line };
}

export function inspectHotspot(state, hotspot) {
  const f = state.flags;
  switch (hotspot.id) {
    case 'bram':
      if (!f.metBram) {
        f.metBram = true;
        f.gotSmallKey = true;
        addItem(state, 'small-key');
        say(state, 'Old Bram', `${bramLine(state)} (He presses a small brass key into your hand.)`);
        return useResult('pickup', null);
      }
      say(state, 'Old Bram', bramLine(state));
      return useResult('talk', null);
    case 'drawer':
      if (f.drawerOpen) { say(state, 'Milo', 'The drawer stands open and empty now.'); return useResult('talk', null); }
      say(state, 'Milo', 'Locked. The little drawer has a keyhole no bigger than a pin.');
      return useResult('denied', null);
    case 'hook':
      if (f.gotWindingKey) { say(state, 'Milo', 'Only dust hangs on the hook now.'); return useResult('talk', null); }
      f.gotWindingKey = true;
      addItem(state, 'winding-key');
      say(state, 'Milo', 'The winding key, big as your hand. It turns the tower door — and the clock itself.');
      return useResult('pickup', null);
    case 'wallclock':
      say(state, 'Milo', 'Eleven forty-seven. The hands haven\'t moved since the storm.');
      return useResult('talk', null);
    case 'door-square':
      state.scene = 'square';
      state.dialogue = null;
      return useResult('travel', null);
    case 'maren':
      if (!f.metMaren) f.metMaren = true;
      say(state, 'Maren', marenLine(state));
      return useResult('talk', null);
    case 'stall':
      say(state, 'Milo', 'Lanterns, ribbons, and one small blue vial labelled MOON-OIL.');
      return useResult('talk', null);
    case 'towerface':
      say(state, 'Milo', 'The tower clock stares down at the square, stuck at eleven forty-seven.');
      return useResult('talk', null);
    case 'tower-door':
      if (f.towerUnlocked) {
        state.scene = 'belfry';
        state.dialogue = null;
        return useResult('travel', null);
      }
      say(state, 'Milo', 'Locked fast. The keyhole is huge — it wants the winding key, not a little one.');
      return useResult('denied', null);
    case 'lane-workshop':
      state.scene = 'workshop';
      state.dialogue = null;
      return useResult('travel', null);
    case 'mechanism':
      if (f.wound) { say(state, 'Milo', 'The clockwork hums, alive and warm.'); return useResult('talk', null); }
      if (!f.gearInstalled) { say(state, 'Milo', 'The clockwork gapes — a gear is missing, and the rest is dry as bone.'); return useResult('talk', null); }
      if (!f.oiled) { say(state, 'Milo', 'The gear is in, but the works are dry as bone. They need moon-oil before they turn.'); return useResult('talk', null); }
      say(state, 'Milo', 'Oiled and ready. Wind her with the winding key.');
      return useResult('talk', null);
    case 'belfry-window':
      say(state, 'Milo', 'Below, the whole town waits under the moon. The festival lanterns are lit — all but the bell.');
      return useResult('talk', null);
    case 'stairs-down':
      state.scene = 'square';
      state.dialogue = null;
      return useResult('travel', null);
    case 'restart':
      return useResult('restart', null);
    default:
      return useResult('talk', null);
  }
}

export function useItemOn(state, hotspot, itemId) {
  const f = state.flags;
  const wrong = (line) => { say(state, 'Milo', line); return useResult('denied', null); };
  switch (hotspot.id) {
    case 'drawer':
      if (itemId === 'small-key' && !f.drawerOpen) {
        f.drawerOpen = true;
        f.gotGear = true;
        f.gotWatch = true;
        removeItem(state, 'small-key');
        addItem(state, 'brass-gear');
        addItem(state, 'pocket-watch');
        say(state, 'Milo', 'The drawer clicks open: a spare brass gear, heavy and bright — and Bram\'s old pocket watch, still ticking.');
        return useResult('pickup', null);
      }
      return wrong('The key doesn\'t fit that lock.');
    case 'maren':
      if (itemId === 'pocket-watch' && !f.tradedWatch) {
        f.tradedWatch = true;
        f.gotOil = true;
        removeItem(state, 'pocket-watch');
        addItem(state, 'moon-oil');
        say(state, 'Maren', 'A pocket watch! Fair trade, lad. Oil the works gentle, like waking a sleeper.');
        return useResult('pickup', null);
      }
      if (itemId === 'pocket-watch') return wrong('Maren already has your watch — and you have her oil.');
      return wrong('Maren shakes her head. "Not that, love. Something that shines."');
    case 'tower-door':
      if (itemId === 'winding-key' && !f.towerUnlocked) {
        f.towerUnlocked = true;
        state.scene = 'belfry';
        state.dialogue = null;
        say(state, 'Milo', 'The winding key turns with a groan. The tower door swings open.');
        return useResult('unlock', null);
      }
      return wrong('That key doesn\'t fit the tower door.');
    case 'mechanism':
      if (itemId === 'brass-gear' && !f.gearInstalled) {
        f.gearInstalled = true;
        removeItem(state, 'brass-gear');
        say(state, 'Milo', 'The brass gear slots home with a satisfying click.');
        return useResult('use', null);
      }
      if (itemId === 'moon-oil' && f.gearInstalled && !f.oiled) {
        f.oiled = true;
        removeItem(state, 'moon-oil');
        say(state, 'Milo', 'Moon-oil sinks into the joints. The gears gleam, ready to turn.');
        return useResult('use', null);
      }
      if (itemId === 'moon-oil' && !f.gearInstalled) return wrong('Oil first would only drip through the gap — the missing gear goes in first.');
      if (itemId === 'winding-key' && f.gearInstalled && f.oiled && !f.wound) {
        f.wound = true;
        f.won = true;
        removeItem(state, 'winding-key');
        say(state, 'Old Bram', 'You wind — the gears catch, the hands sweep to twelve, and the bell strikes midnight!');
        return useResult('win', null);
      }
      if (itemId === 'winding-key' && f.gearInstalled && !f.oiled) return wrong('The works are too dry — they\'d grind and jam. Oil them first.');
      if (itemId === 'winding-key' && !f.gearInstalled) return wrong('Nothing to wind yet — a gear is missing from the works.');
      return wrong('That doesn\'t fit here.');
    default:
      return wrong('That doesn\'t belong here.');
  }
}

export function resetGame(state) {
  const fresh = {
    scene: 'workshop',
    flags: {
      metBram: false, gotSmallKey: false, drawerOpen: false, gotGear: false,
      gotWatch: false, gotWindingKey: false, metMaren: false, tradedWatch: false,
      gotOil: false, towerUnlocked: false, gearInstalled: false, oiled: false,
      wound: false, won: false,
    },
    inventory: [], selected: null, dialogue: null,
  };
  Object.assign(state, fresh);
}
