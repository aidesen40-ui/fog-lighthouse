// The Fog Lighthouse — wiring.
//
// One job: connect clicks and keys to the state machine and the renderer.
// Loads last, after config.js, state.js and render.js. Reads ?shot= once
// at startup for screenshot presets; with no shot it starts a fresh game.
// Every hotspot answers to mouse and keyboard alike (Enter or Space on a
// focused hotspot), so the game plays with keyboard and mouse.

(function () {
  'use strict';

  var state = FogState.freshState();

  // The lamp lights, then the victory screen follows a beat later, once
  // the beam has swept out across the fog.
  function afterLampLit() {
    FogRender.setLamp(true);
    FogRender.setObjective(FogConfig.OBJECTIVES.done);
    window.setTimeout(function () {
      FogRender.showWin();
    }, 1400);
  }

  function onKeeper() {
    FogRender.say('Mara', FogConfig.LINES[FogState.keeperLine(state)]);
  }

  function onTelescope() {
    var result = FogState.useTelescope(state);
    if (result.tookKey) FogRender.fillSlot('key', true);
    FogRender.say('Mara', FogConfig.LINES[result.line]);
    FogRender.setObjective(FogConfig.OBJECTIVES[FogState.stageOf(state)]);
  }

  function onChest() {
    var result = FogState.useChest(state);
    if (result.tookOil) FogRender.fillSlot('oil', true);
    FogRender.say('Mara', FogConfig.LINES[result.line]);
    FogRender.setObjective(FogConfig.OBJECTIVES[FogState.stageOf(state)]);
  }

  function onDoor() {
    var result = FogState.useDoor(state);
    FogRender.say('Mara', FogConfig.LINES[result.line]);
    if (result.litLamp) afterLampLit();
  }

  function onSlotKey() {
    if (state.key) FogRender.say('Mara', FogConfig.LINES.keyInspected);
  }

  function onSlotOil() {
    if (state.oil) FogRender.say('Mara', FogConfig.LINES.oilInspected);
  }

  // Play again: a fresh state, a fresh view, the opening line.
  function resetGame() {
    state = FogState.freshState();
    FogRender.paintState(state, 'opening');
  }

  // A click and a keyboard press do the same thing.
  function clickable(id, handler) {
    var el = document.getElementById(id);
    if (!el) throw new Error('Fog Lighthouse: missing element #' + id);
    el.addEventListener('click', handler);
    el.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handler();
      }
    });
  }

  clickable('keeper', onKeeper);
  clickable('hotScope', onTelescope);
  clickable('hotChest', onChest);
  clickable('hotDoor', onDoor);
  clickable('slotKey', onSlotKey);
  clickable('slotOil', onSlotOil);

  var again = document.getElementById('playAgain');
  if (again) again.addEventListener('click', resetGame);

  // ?shot=start|key|chest|lit presets a state for screenshots. The preset
  // is built from the same transitions as clicks, and its dialogue is the
  // line that moment would say, so a screenshot shows a real game state.
  var shot = new URLSearchParams(window.location.search).get('shot');
  if (shot && FogConfig.SHOTS.indexOf(shot) !== -1 && shot !== 'start') {
    state = FogState.stateForShot(shot);
    var lastLine = shot === 'key' ? 'scopeFirst' : shot === 'chest' ? 'chestOpened' : 'doorLit';
    FogRender.paintState(state, lastLine);
  } else {
    FogRender.paintState(state, 'opening');
  }

  // Exposed for play-testing: the page's own state, read-only from outside.
  window.FogLighthouse = {
    state: function () {
      return { key: state.key, oil: state.oil, lit: state.lit, scopeUsed: state.scopeUsed };
    },
    reset: resetGame,
  };
})();
