// Pure price math, shared by the page and the tests.
export function recommend(cfg, { guests, hours, bar }) {
  const load = guests * (hours > 6 ? 1.15 : 1) * (bar ? 1.1 : 1);
  const fit = cfg.trailers.find(t => load <= t.guests * 1.1);
  return fit ? { trailer: fit, count: 1 } : { trailer: cfg.trailers.at(-1), count: Math.ceil(load / (cfg.trailers.at(-1).guests * 1.1)) };
}
export function quote(cfg, { trailerId, count = 1, days = 1, miles = 0, weekday = false, extras = [] }) {
  const t = cfg.trailers.find(x => x.id === trailerId);
  const lines = [[`${t.name}${count > 1 ? ` × ${count}` : ''}, up to 3 days`, t.price * count]];
  const extraDays = Math.max(0, days - 3);
  if (extraDays) lines.push([`${extraDays} more day${extraDays > 1 ? 's' : ''}`, t.extraDay * extraDays * count]);
  if (weekday) lines.push([`Monday to Thursday, ${cfg.weekdayDiscount * 100}% off`, -Math.round(lines.reduce((a, l) => a + l[1], 0) * cfg.weekdayDiscount)]);
  const over = Math.max(0, Math.ceil(miles - cfg.includedMiles));
  if (over) lines.push([`${over} miles past the first ${cfg.includedMiles}`, over * cfg.perMile * count]);
  for (const id of extras) { const e = cfg.extras.find(x => x.id === id); if (e) lines.push([e.name, e.price * (id === 'generator' ? count : 1)]); }
  const total = lines.reduce((a, l) => a + l[1], 0);
  return { lines, total, deposit: Math.round(total * cfg.deposit) };
}
