export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}

export function clearDialogue(state) {
  state.dialogue = null;
}

export function bramLine(state) {
  const f = state.flags;
  if (f.won) return 'Listen to her sing! You did it, Milo. The town will remember this midnight.';
  if (f.gotOil) return 'Moon-oil! Now the works will wake. Fit the gear, oil it gentle, then wind her with the big key. Go, lad — midnight won\'t wait.';
  if (f.gotGear) return 'A gear alone won\'t turn dry works. Maren at the market keeps moon-oil — she trades for something that shines.';
  if (f.gotSmallKey) return 'The drawer under the bench holds the spare brass gear — and my old pocket watch. The key fits it. Bring the gear to the tower when you have it.';
  return 'Milo! The town clock stopped at eleven forty-seven. If it won\'t strike midnight, the festival bell stays silent — and the town blames the clockmaker. That\'s us, lad.';
}

export function marenLine(state) {
  const f = state.flags;
  if (f.tradedWatch) return 'Off you go — the tower won\'t fix itself. And mind the gears, love.';
  return 'Moon-oil? Aye, one vial left. It costs something that shines — I collect bright things, see.';
}

export function hintFor(state) {
  const f = state.flags;
  if (f.won) return 'The clock strikes midnight. The festival is saved.';
  if (f.oiled) return 'The works are oiled. Wind the clock with the winding key.';
  if (f.gearInstalled) return 'The gear is in. The dry works need moon-oil — Maren sells it.';
  if (f.towerUnlocked) return 'The tower door stands open. Climb to the clockwork.';
  if (f.gotOil) return 'Take the moon-oil to the tower and wake the clockwork.';
  if (f.gotGear) return 'Maren at the market trades moon-oil for something shiny.';
  if (f.gotSmallKey) return 'The small key opens the drawer under the workbench.';
  return 'Talk to Old Bram — the town clock has stopped.';
}
