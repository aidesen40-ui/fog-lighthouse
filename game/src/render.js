// The Fog Lighthouse — rendering.
//
// One job: turn a state into pixels. Every function here touches the DOM
// and nothing else; state.js decides what happened, this file shows it.
// All lookups happen once, up front, so a missing element fails loudly
// instead of silently swallowing a click.

var FogRender = (function () {
  'use strict';

  function byId(id) {
    var el = document.getElementById(id);
    if (!el) throw new Error('Fog Lighthouse: missing element #' + id);
    return el;
  }

  // Grabbed once: the dialogue line, the objective, the lamp, the beam,
  // the victory overlay, and both inventory slots.
  var lineEl = byId('line');
  var objectiveEl = byId('objective');
  var lampGlowEl = byId('lampGlow');
  var beamEl = byId('beam');
  var winEl = byId('win');
  var slots = {
    key: byId('slotKey'),
    oil: byId('slotOil'),
  };

  // Mara speaks: a bold name, then the line as plain text (never HTML, so
  // a line can hold an apostrophe or a quote without breaking the page).
  function say(who, text) {
    lineEl.textContent = '';
    var name = document.createElement('b');
    name.textContent = who + ': ';
    lineEl.appendChild(name);
    lineEl.appendChild(document.createTextNode(text));
  }

  // The objective line under the dialogue box.
  function setObjective(text) {
    objectiveEl.textContent = text;
  }

  // Fill one inventory slot with its item, or empty it back out.
  function fillSlot(itemKey, filled) {
    var item = FogConfig.ITEMS[itemKey];
    var slot = slots[itemKey];
    if (filled) {
      slot.classList.add('full');
      slot.textContent = item.icon + ' ' + item.label;
    } else {
      slot.classList.remove('full');
      slot.textContent = '— empty —';
    }
  }

  // The lamp room glows and the beam sweeps out once the lamp is lit.
  function setLamp(lit) {
    lampGlowEl.classList.toggle('lit', lit);
    beamEl.classList.toggle('lit', lit);
  }

  // The victory overlay, shown after a short beat so the beam lands first.
  function showWin() {
    winEl.classList.add('show');
  }

  function hideWin() {
    winEl.classList.remove('show');
  }

  // Paint a whole state at once: the dialogue, the objective, both slots,
  // the lamp, and the victory overlay. Used by the ?shot= presets and by
  // reset; live clicks paint the smaller pieces instead.
  function paintState(state, lineKey) {
    say('Mara', FogConfig.LINES[lineKey]);
    setObjective(FogConfig.OBJECTIVES[FogState.stageOf(state)]);
    fillSlot('key', state.key);
    fillSlot('oil', state.oil);
    setLamp(state.lit);
    if (state.lit) {
      showWin();
    } else {
      hideWin();
    }
  }

  return {
    say: say,
    setObjective: setObjective,
    fillSlot: fillSlot,
    setLamp: setLamp,
    showWin: showWin,
    hideWin: hideWin,
    paintState: paintState,
  };
})();
