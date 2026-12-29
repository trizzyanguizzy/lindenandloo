import { recommend, quote } from './quote.mjs';
const C = window.LL, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const usd = n => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US');
const store = { get(k){ try { return JSON.parse(sessionStorage.getItem(k)); } catch { return null; } }, set(k,v){ try { sessionStorage.setItem(k, JSON.stringify(v)); } catch {} } };

const menu = $('.menu'); menu?.addEventListener('click', () => { const o = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', o); $('.top').classList.toggle('open', o); });

const sw = $('.switch'); sw?.addEventListener('click', () => { const on = sw.getAttribute('aria-pressed') !== 'true'; sw.setAttribute('aria-pressed', on); $('.hero').classList.toggle('dark', !on); });

$$('.look').forEach(l => { const show = id => { l.querySelectorAll('li').forEach(e => e.classList.toggle('on', e.dataset.for === id)); l.querySelectorAll('.spot').forEach(e => e.setAttribute('aria-pressed', e.dataset.spot === id)); };
  l.querySelectorAll('.spot').forEach(b => b.addEventListener('click', () => show(b.dataset.spot))); show('light'); });

const q = $('#quote');
if (q) { let chosen = null;
  const run = () => {
    const guests = +$('#q-guests').value, hours = +$('#q-hours').value, bar = $('#q-bar').checked;
    const pl = $('#q-place'), other = pl.value === 'other'; $('#q-miles-wrap').hidden = !other;
    const miles = other ? Math.max(0, +$('#q-miles').value || 0) : +pl.value;
    const rec = recommend(C, { guests, hours, bar }); const id = chosen || rec.trailer.id; const count = id === rec.trailer.id ? rec.count : 1;
    q.querySelector(`[name=trailer][value=${id}]`).checked = true;
    $('#q-guests-out').textContent = guests;
    const extras = $$('[name=extra]:checked').map(e => e.value);
    const r = quote(C, { trailerId: id, count, miles, weekday: $('#q-week').checked, extras });
    const t = C.trailers.find(x => x.id === id), i = C.trailers.indexOf(t), ri = C.trailers.indexOf(rec.trailer);
    $('#q-why').textContent = rec.count > 1 && id === rec.trailer.id ? `For ${guests} guests I’d bring ${rec.count} trailers.` : id === rec.trailer.id ? `For ${guests} guests I’d bring ${t.name}.` : i < ri || rec.count > 1 ? `${t.name} would be tight for ${guests} guests. Expect a line after dinner.` : `${t.name} is roomier than you need. ${rec.trailer.name} would do.`;
    $('#q-lines').replaceChildren(...r.lines.flatMap(([a, b]) => { const dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = a; dd.textContent = usd(b); return [dt, dd]; }));
    $('#q-total').textContent = usd(r.total); $('#q-dep').textContent = `Plus sales tax. ${usd(r.deposit)} holds the date.`;
    store.set('ll-quote', { guests, place: other ? '' : pl.selectedOptions[0].text, text: r.lines.map(l => `${l[0]}: ${usd(l[1])}`).join('; ') + `. Total ${usd(r.total)} before tax`, total: usd(r.total), trailer: t.name });
  };
  q.addEventListener('input', e => { if (e.target.name === 'trailer') chosen = e.target.value; if (e.target.id === 'q-guests') chosen = null; run(); }); q.addEventListener('submit', e => e.preventDefault()); run();
  $('#q-go').addEventListener('click', () => store.set('ll-carry', true));
}

const b = $('#book');
if (b) { const s = $('#b-status'), saved = store.get('ll-carry') && store.get('ll-quote'), pick = C.trailers.find(t => t.id === new URLSearchParams(location.search).get('trailer'));
  if (pick) { $('#b-quote').value = 'Asked about ' + pick.name; $('#carried').textContent = `You’re asking about ${pick.name}.`; $('#carried').hidden = false; }
  else if (saved) { $('#b-guests').value = saved.guests; if (saved.place) $('#b-place').value = saved.place; $('#b-quote').value = saved.text; $('#carried').textContent = `Your estimate came along: ${saved.trailer}, ${saved.total} before tax.`; $('#carried').hidden = false; }
  const d = new Date(); $('#b-date').min = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  b.addEventListener('submit', async e => { e.preventDefault(); const bad = [...b.elements].find(x => x.willValidate && !x.checkValidity());
    if (bad) { s.className = 'bad'; s.textContent = `Please check “${b.querySelector(`label[for=${bad.id}]`).firstChild.textContent.trim()}”. ${bad.validationMessage}`; bad.focus(); return; }
    const data = new FormData(b), body = [...data].filter(([k, v]) => v && k !== '_gotcha').map(([k, v]) => `${k}: ${v}`).join('\n');
    if (C.formEndpoint) { s.className = ''; s.textContent = 'Sending…'; try { const r = await fetch(C.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } }); if (!r.ok) throw 0; b.reset(); s.className = 'good'; s.textContent = 'Sent. I’ll write back soon, usually the same day.'; window.fbq?.('track', 'Lead'); window.gtag?.('event', 'generate_lead'); } catch { s.className = 'bad'; s.textContent = 'That didn’t send. Your answers are still here, so please try again in a minute.'; } }
    else if (C.email) { location.href = `mailto:${C.email}?subject=${encodeURIComponent('Checking a date: ' + data.get('date'))}&body=${encodeURIComponent(body)}`; s.className = 'good'; s.textContent = 'Your email app should open with everything filled in. Press send there.'; }
    else { s.className = 'bad'; s.textContent = 'Bookings aren’t open yet, so this wasn’t sent. Please check back soon.'; } });
}
// add ?slots=1 to any page address to see where photos and videos go
if (new URLSearchParams(location.search).has('slots')) { $$('.slot').forEach(e => e.hidden = false); $$('a[href]').forEach(a => { const h = a.getAttribute('href'); if (/^[\w-]+\.html/.test(h)) { const [p, f] = h.split('#'); a.href = p + (p.includes('?') ? '&' : '?') + 'slots=1' + (f ? '#' + f : ''); } }); }
