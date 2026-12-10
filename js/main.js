// Mobile nav toggle + footer year
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}
document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });

// Editable content (prices, hours, announcement) lives in content/site.json
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
fetch('content/site.json', { cache: 'no-cache' })
  .then(r => r.json())
  .then(data => {
    const banner = document.querySelector('[data-announcement]');
    if (banner && data.announcement) { banner.textContent = data.announcement; banner.hidden = false; }

    document.querySelectorAll('[data-services]').forEach(ul => {
      ul.innerHTML = (data.services || []).map(s => `
        <li><span class="name">${esc(s.name)}<span class="desc">${esc(s.description)}</span></span>
        <span class="dots"></span><span class="price">${s.price ? esc(s.price) : '<small>Call or text</small>'}</span></li>`).join('');
    });

    document.querySelectorAll('[data-hours]').forEach(t => {
      t.innerHTML = (data.hours || []).map(h => `<tr><td>${esc(h.days)}</td><td>${esc(h.time)}</td></tr>`).join('');
    });

    document.querySelectorAll('[data-payment]').forEach(el => { if (data.payment) el.textContent = data.payment; });
  })
  .catch(() => {});
