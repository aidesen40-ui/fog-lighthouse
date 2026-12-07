// The Fog Lighthouse — game state.
//
// One job: the puzzle's truth. Four flags and the rules that move them.
// This file never touches the page: it answers "what happens when the
// player uses X" and render.js paints the answer. Pure logic, so the same
// transitions serve real clicks and the ?shot= screenshot presets.

var FogState = (function () {
  'use strict';

  // A fresh game: nothing found, lamp dark, telescope never used.
  function freshState() {
    return { key: false, oil: false, lit: false, scopeUsed: false };
  }

  // The stages the objective line tracks: start -> key -> oil -> done.
  function stageOf(state) {
    if (state.lit) return 'done';
    if (state.oil) return 'oil';
    if (state.key) return 'key';
    return 'start';
  }

  // Which line Mara says when the player clicks her. She remembers.
  function keeperLine(state) {
    if (state.lit) return 'keeperLit';
    if (state.oil) return 'keeperHasOil';
    if (state.key) return 'keeperHasKey';
    return 'keeperIdle';
  }

  // The telescope: first use finds the brass key under its leg.
  // Returns the line key and whether the key was just taken.
  function useTelescope(state) {
    if (state.lit) return { line: 'scopeAfterLit', tookKey: false };
    if (!state.scopeUsed) {
      state.scopeUsed = true;
      state.key = true;
      return { line: 'scopeFirst', tookKey: true };
    }
    if (!state.key) return { line: 'scopeAgain', tookKey: false };
    return { line: 'scopeAgain', tookKey: false };
  }

  // The sea chest: locked without the key, gives lamp oil with it.
  // Returns the line key and whether the oil was just taken.
  function useChest(state) {
    if (state.lit) return { line: 'chestAfterLit', tookOil: false };
    if (!state.key) return { line: 'chestLocked', tookOil: false };
    if (!state.oil) {
      state.oil = true;
      return { line: 'chestOpened', tookOil: true };
    }
    return { line: 'chestEmpty', tookOil: false };
  }

  // The lighthouse door: needs the oil; with it the lamp lights and the
  // game is won. Returns the line key and whether the lamp just lit.
  function useDoor(state) {
    if (state.lit) return { line: 'doorAfterLit', litLamp: false };
    if (!state.oil) return { line: 'doorNoOil', litLamp: false };
    state.lit = true;
    return { line: 'doorLit', litLamp: true };
  }

  // A ?shot= preset rebuilt from transitions, never by poking flags from
  // outside: 'key' plays the telescope, 'chest' plays telescope then
  // chest, 'lit' plays the whole chain. Unknown names mean a fresh game.
  function stateForShot(shot) {
    var state = freshState();
    if (shot === 'key' || shot === 'chest' || shot === 'lit') {
      useTelescope(state);
    }
    if (shot === 'chest' || shot === 'lit') {
      useChest(state);
    }
    if (shot === 'lit') {
      useDoor(state);
    }
    return state;
  }

  return {
    freshState: freshState,
    stageOf: stageOf,
    keeperLine: keeperLine,
    useTelescope: useTelescope,
    useChest: useChest,
    useDoor: useDoor,
    stateForShot: stateForShot,
  };
})();
