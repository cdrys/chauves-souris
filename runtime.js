/*
 * Moteur minimal de la maquette « Atlas des pressions nocturnes ».
 * Chaque page contient un modèle (<template id="dc-template">) et sa logique
 * (<script type="text/x-dc" id="dc-logic">, une classe Component).
 * Ce script affiche le modèle, remplit les {{ valeurs }}, répète les <sc-for>,
 * affiche ou masque les <sc-if>, branche les événements (onClick, onChange)
 * et réaffiche la page à chaque changement d'état. Si la logique définit
 * afterRender(), elle est appelée après chaque affichage (utilisé pour la carte).
 */
(function () {
  'use strict';

  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch) { Object.assign(this.state, patch); scheduleRender(); }
    forceUpdate() { scheduleRender(); }
  }

  const tpl = document.getElementById('dc-template');
  const code = document.getElementById('dc-logic').textContent;
  const app = document.getElementById('app');
  const Component = new Function('DCLogic', code + '\nreturn Component;')(DCLogic);
  const comp = new Component({});

  const HOLE = /{{\s*([^}]+?)\s*}}/g;
  const WHOLE = /^\s*{{\s*([^}]+?)\s*}}\s*$/;
  const EVENTS = { onclick: 'click', onchange: 'change', oninput: 'input' };

  function resolve(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  }
  const fill = (text, scope) => text.replace(HOLE, (_, p) => {
    const v = resolve(p, scope);
    return v == null ? '' : String(v);
  });

  function process(node, scope) {
    if (node.nodeType === 3) {
      if (node.textContent.includes('{{')) node.textContent = fill(node.textContent, scope);
      return;
    }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();

    if (tag === 'sc-for') {
      const list = resolve(node.getAttribute('list').match(WHOLE)[1], scope) || [];
      const as = node.getAttribute('as');
      const frag = document.createDocumentFragment();
      list.forEach((item, i) => {
        node.childNodes.forEach((child) => {
          const copy = child.cloneNode(true);
          frag.appendChild(copy);
          process(copy, Object.assign({}, scope, { [as]: item, $index: i }));
        });
      });
      node.replaceWith(frag);
      return;
    }
    if (tag === 'sc-if') {
      const value = resolve(node.getAttribute('value').match(WHOLE)[1], scope);
      if (!value) { node.remove(); return; }
      const kids = Array.from(node.childNodes);
      node.replaceWith(...kids);
      kids.forEach((k) => process(k, scope));
      return;
    }

    Array.from(node.attributes).forEach((attr) => {
      const name = attr.name.toLowerCase();
      const whole = attr.value.match(WHOLE);
      if (EVENTS[name]) {
        node.removeAttribute(attr.name);
        const fn = whole && resolve(whole[1], scope);
        if (typeof fn === 'function') node.addEventListener(EVENTS[name], fn);
        return;
      }
      if (!attr.value.includes('{{')) return;
      if (whole) {
        const v = resolve(whole[1], scope);
        if (name === 'checked') { node.checked = !!v; node.removeAttribute(attr.name); return; }
        if (name === 'value') { node.value = v; node.setAttribute('value', v); return; }
        if (name.startsWith('aria-')) { node.setAttribute(attr.name, String(v)); return; }
        if (v === false || v == null) node.removeAttribute(attr.name);
        else node.setAttribute(attr.name, v === true ? '' : String(v));
      } else {
        node.setAttribute(attr.name, fill(attr.value, scope));
      }
    });
    Array.from(node.childNodes).forEach((c) => process(c, scope));
  }

  // Garde les valeurs des champs (recherche, liste déroulante) d'un affichage à l'autre
  function keepFields() {
    const kept = {};
    app.querySelectorAll('input[id], select[id]').forEach((el) => {
      if (el.type !== 'checkbox' && el.type !== 'range') kept[el.id] = el.value;
    });
    return kept;
  }

  function render() {
    const kept = keepFields();
    const focusId = document.activeElement && document.activeElement.id;
    const frag = tpl.content.cloneNode(true);
    const vals = comp.renderVals();
    Array.from(frag.childNodes).forEach((n) => process(n, vals));
    app.replaceChildren(frag);
    Object.entries(kept).forEach(([id, v]) => { const el = document.getElementById(id); if (el) el.value = v; });
    if (focusId) { const el = document.getElementById(focusId); if (el) el.focus({ preventScroll: true }); }
    // Laisse la page faire son travail après l'affichage (ex. replacer la carte Leaflet)
    if (typeof comp.afterRender === 'function') comp.afterRender();
  }

  let queued = false;
  function scheduleRender() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; render(); });
  }

  render();
})();
