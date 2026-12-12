// Cal.com booking: OFF until "cal_link" in content/booking.json is filled in (e.g. "lupescuts/haircut").
// While off, the Book page shows the text/call card. When on, the Cal.com calendar replaces it.
{
  const box = document.getElementById('cal-inline');
  const fallback = document.getElementById('book-fallback');
  fetch('content/booking.json', { cache: 'no-cache' }).then(r => r.json()).then(d => {
    const link = (d.cal_link || '').trim();
    if (!box || !link) return;
    (function (C, A, L) { const p = (a, ar) => a.q.push(ar); const doc = C.document; C.Cal = C.Cal || function () { const cal = C.Cal; const ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; doc.head.appendChild(doc.createElement('script')).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const ns = ar[1]; api.q = api.q || []; if (typeof ns === 'string') { cal.ns[ns] = cal.ns[ns] || api; p(cal.ns[ns], ar); p(cal, ['initNamespace', ns]); } else p(cal, ar); return; } p(cal, ar); }; })(window, 'https://app.cal.com/embed/embed.js', 'init');
    Cal('init', { origin: 'https://cal.com' });
    Cal('inline', { elementOrSelector: '#cal-inline', calLink: link, layout: 'month_view' });
    Cal('ui', { styles: { branding: { brandColor: '#E1261C' } }, hideEventTypeDetails: false, layout: 'month_view' });
    box.hidden = false;
    if (fallback) fallback.classList.add('small');
  }).catch(() => {});
}
