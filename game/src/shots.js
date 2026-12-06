import { say } from './dialogue.js';
import { addItem } from './inventory.js';

export function stageShot(state, name) {
  state.shot = true;
  const f = state.flags;
  if (name === 'cover') {
    state.scene = 'workshop';
    f.metBram = true;
    f.gotSmallKey = true;
    f.drawerOpen = true;
    f.gotGear = true;
    f.gotWatch = true;
    addItem(state, 'brass-gear');
    addItem(state, 'pocket-watch');
    say(state, 'Old Bram', 'The drawer under the bench holds the spare brass gear — and my old pocket watch. The key fits it. Bring the gear to the tower when you have it.');
    return true;
  }
  if (name === 'trader') {
    state.scene = 'square';
    f.metBram = true;
    f.gotSmallKey = true;
    f.drawerOpen = true;
    f.gotGear = true;
    f.gotWatch = true;
    f.gotWindingKey = true;
    f.metMaren = true;
    addItem(state, 'pocket-watch');
    addItem(state, 'winding-key');
    say(state, 'Maren', 'Moon-oil? Aye, one vial left. It costs something that shines — I collect bright things, see.');
    return true;
  }
  if (name === 'belfry') {
    state.scene = 'belfry';
    f.metBram = true;
    f.gotSmallKey = true;
    f.drawerOpen = true;
    f.gotGear = true;
    f.gotWatch = true;
    f.gotWindingKey = true;
    f.metMaren = true;
    f.tradedWatch = true;
    f.gotOil = true;
    f.towerUnlocked = true;
    f.gearInstalled = true;
    addItem(state, 'moon-oil');
    addItem(state, 'winding-key');
    say(state, 'Milo', 'The gear is in, but the works are dry as bone. They need moon-oil before they turn.');
    return true;
  }
  if (name === 'win') {
    state.scene = 'belfry';
    f.metBram = true;
    f.gotSmallKey = true;
    f.drawerOpen = true;
    f.gotGear = true;
    f.gotWatch = true;
    f.gotWindingKey = true;
    f.metMaren = true;
    f.tradedWatch = true;
    f.gotOil = true;
    f.towerUnlocked = true;
    f.gearInstalled = true;
    f.oiled = true;
    f.wound = true;
    f.won = true;
    say(state, 'Old Bram', 'You wind — the gears catch, the hands sweep to twelve, and the bell strikes midnight!');
    return true;
  }
  return false;
}
