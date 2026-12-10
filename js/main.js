// Mobile menu, language switch (EN/ES), editable content, scroll reveal
{
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', nav.classList.toggle('open')));
  document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let lang = 'en';
  try { lang = localStorage.getItem('lang') || ((navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en'); } catch (e) {}
  let data = null;

  const render = () => {
    const t = (window.I18N || {})[lang] || {};
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { const v = t[el.dataset.i18n]; if (v) el.textContent = v; });
    document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    if (!data) return;
    const pick = (o, k) => o[`${k}_${lang}`] || o[`${k}_en`] || '';
    const banner = document.querySelector('[data-announcement]');
    if (banner) { const a = pick(data, 'announcement'); banner.textContent = a; banner.hidden = !a; }
    document.querySelectorAll('[data-services]').forEach(ul => {
      ul.innerHTML = (data.services || []).map(s => `<li><span class="name">${esc(pick(s, 'name'))}</span>` +
        (s.price ? `<span class="price set">${esc(s.price)}</span>` : `<span class="price">${esc(t.call_text)}</span>`) + '</li>').join('');
    });
    document.querySelectorAll('[data-hours]').forEach(tb => {
      tb.innerHTML = (data.hours || []).map(h => `<tr><td>${esc(pick(h, 'days'))}</td><td>${esc(pick(h, 'time'))}</td></tr>`).join('');
    });
  };

  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang; try { localStorage.setItem('lang', lang); } catch (e) {} render();
  }));
  render();
  fetch('content/site.json', { cache: 'no-cache' }).then(r => r.json()).then(d => { data = d; render(); }).catch(() => {});

  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .15 }) : null;
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 0.12}s`;
    io ? io.observe(el) : el.classList.add('in');
  });
}
