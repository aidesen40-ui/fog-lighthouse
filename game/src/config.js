// The Fog Lighthouse — game data.
//
// One job: every fixed word the game shows. No DOM access here, no state
// changes here. state.js owns the flags, render.js owns the page, main.js
// wires the clicks. Keep the words here so the story can be re-read in one
// place.

var FogConfig = (function () {
  'use strict';

  // Mara's lines, keyed by the moment she says them. The keeper remembers
  // what the player already did, so the same click says something new.
  var LINES = {
    opening:
      "Fog's rolling in, and a ship is out there. The lamp is dark — " +
      'I need to light it before the ship reaches the rocks.',
    keeperIdle:
      'The telescope might show me where the ship is… and what I dropped ' +
      'around here yesterday.',
    keeperHasKey:
      'That key should open the old sea chest. Something useful is always ' +
      'stashed in there.',
    keeperHasOil:
      'I have the oil. Now the lighthouse door — the lamp is waiting up there.',
    keeperLit:
      'The lamp is lit. Tonight the sea is safe — thank you for helping.',
    scopeFirst:
      'There — the ship is close to the rocks! And look, my brass key is ' +
      'tucked under the telescope leg. Taken!',
    scopeAgain:
      'The ship is still out there. Hurry — open the chest with the key.',
    scopeAfterLit:
      'Through the telescope the ship is turning away. We did it.',
    chestLocked:
      'Locked tight. The brass key must be around here somewhere — ' +
      'maybe near the telescope?',
    chestOpened:
      'Click! The key turns. Inside: a full can of lamp oil, just as I ' +
      'hoped. Now for the lighthouse door!',
    chestEmpty:
      'Only old rope and a spare wick left in the chest now.',
    chestAfterLit:
      'The chest is empty now. Everything went into lighting the lamp.',
    doorNoOil:
      'The door is open, but the lamp upstairs is dry. I need lamp oil ' +
      'first — check the sea chest.',
    doorLit:
      "Oil in, wick trimmed… there! The lamp catches. Look at that beam!",
    doorAfterLit:
      'The lamp room is warm and bright. All is well.',
    keyInspected:
      'A brass key — it opens the old sea chest by the rocks.',
    oilInspected:
      'Lamp oil — enough to keep the light burning all night.',
  };

  // The objective line under the dialogue, one per stage of the puzzle.
  var OBJECTIVES = {
    start:
      'Objective: find a way into the lamp room. Try the telescope, the sea chest, and the lighthouse door.',
    key: 'Objective: the brass key should open the old sea chest.',
    oil: 'Objective: take the oil to the lighthouse door and light the lamp.',
    done: 'Objective complete: the fog lighthouse shines again.',
  };

  // The two things the inventory strip can hold.
  var ITEMS = {
    key: { slot: 'slotKey', label: 'Brass Key', icon: '🔑' },
    oil: { slot: 'slotOil', label: 'Lamp Oil', icon: '🛢️' },
  };

  // The three hotspots the scene offers, in the order a player finds them.
  var HOTSPOTS = [
    { id: 'hotScope', name: 'Brass telescope' },
    { id: 'hotChest', name: 'Old sea chest' },
    { id: 'hotDoor', name: 'Lighthouse door' },
  ];

  // ?shot= presets for screenshots: start is the fresh game, key is after
  // the telescope, chest is after the chest, lit is the lamp lit with the
  // victory screen showing. Playing by clicks reaches the same states.
  var SHOTS = ['start', 'key', 'chest', 'lit'];

  return {
    LINES: LINES,
    OBJECTIVES: OBJECTIVES,
    ITEMS: ITEMS,
    HOTSPOTS: HOTSPOTS,
    SHOTS: SHOTS,
  };
})();
