/* formulario.js — Flamenco & Events Barcelona
   ─────────────────────────────────────────────────────────
   ÚNIC LLOC A CONFIGURAR: enganxa aquí l'adreça del formulari
   de Formspree (destí: info@flamencoeventsbarcelona.com).
   Exemple: 'https://formspree.io/f/abcdwxyz'
   Mentre estigui buit, el formulari obre el correu de la persona
   amb tot escrit i ofereix WhatsApp: no es perd cap petició.
   ───────────────────────────────────────────────────────── */
const FEB_FORM_ENDPOINT = '';
const FEB_EMAIL = 'info@flamencoeventsbarcelona.com';
const FEB_WA    = '34662432855';

(function () {
  const lang = () => localStorage.getItem('feb-lang') || 'es';
  const tr = k => (i18n[lang()] || i18n.es)[k] || i18n.es[k] || '';

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-feb-form]').forEach(init);
  });

  function init(form) {
    const btn = form.querySelector('.fm-submit');
    const box = form.querySelector('.fm-status');

    /* contacto.html?servicio=talleres → preselecciona el servei */
    const serv = new URLSearchParams(location.search).get('servicio');
    const sel = form.querySelector('[name="servicio"]');
    if (serv && sel && [...sel.options].some(o => o.value === serv)) sel.value = serv;

    /* Botons d'ocasió (eventos.html): trien el tipus i porten al formulari */
    document.querySelectorAll('[data-tipo]').forEach(b => b.addEventListener('click', () => {
      const tipo = form.querySelector('[name="tipo"]');
      if (tipo) tipo.value = b.dataset.tipo;
      setTimeout(() => form.elements.nombre.focus({ preventScroll: true }), 700);
    }));

    /* El correu el llegeix l'equip: les etiquetes van sempre en castellà */
    const dades = () => [...form.elements]
      .filter(el => el.name && el.name[0] !== '_' && el.value.trim())
      .map(el => [el.name.charAt(0).toUpperCase() + el.name.slice(1), el.value.trim()]);
    const asunto = () => form.dataset.asunto + ' · ' + form.elements.nombre.value.trim();
    const text = () => dades().map(([k, v]) => k + ': ' + v).join('\n');
    const mailto = () => 'mailto:' + FEB_EMAIL + '?subject=' + encodeURIComponent(asunto()) + '&body=' + encodeURIComponent(text());
    const wa = () => 'https://wa.me/' + FEB_WA + '?text=' + encodeURIComponent(asunto() + '\n' + text());

    const avisa = (key, alternatives) => {
      box.hidden = false;
      box.className = 'fm-status' + (key === 'fm.ok' ? ' is-ok' : '');
      box.innerHTML = '';
      const p = document.createElement('p');
      p.dataset.i18n = key; p.textContent = tr(key);
      box.appendChild(p);
      if (alternatives) [['fm.wa', wa()], ['fm.mail', mailto()]].forEach(([k, href]) => {
        const a = document.createElement('a');
        a.className = 'btn btn-sm btn-outline'; a.href = href;
        a.dataset.i18n = k; a.textContent = tr(k);
        if (href.startsWith('https')) { a.target = '_blank'; a.rel = 'noopener'; }
        box.appendChild(a);
      });
    };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (form.elements._gotcha.value) return;          /* robot */
      if (!FEB_FORM_ENDPOINT) { avisa('fm.manual', true); location.href = mailto(); return; }

      const label = btn.querySelector('span');
      btn.disabled = true; label.textContent = tr('fm.enviando');
      try {
        const fd = new FormData();
        dades().forEach(([k, v]) => fd.append(k === 'Email' ? 'email' : k, v));
        fd.append('_subject', asunto());
        const r = await fetch(FEB_FORM_ENDPOINT, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(r.status);
        form.reset();
        avisa('fm.ok', false);
      } catch (_) {
        avisa('fm.error', true);
      }
      btn.disabled = false; label.textContent = tr('fm.enviar');
    });
  }
})();
