export function stats(rows) {
  const sum = (key) => rows.reduce((n, r) => n + r[key], 0);
  const requests = sum("requests"),
    errors = sum("errors");
  const costs = rows.filter((r) => r.cost_usd != null);
  return {
    requests,
    errors,
    rate: requests ? (errors * 100) / requests : null,
    cost: costs.length
      ? costs.reduce((n, r) => n + Math.round(r.cost_usd * 100), 0) / 100
      : null,
  };
}
export function summarizeServices(rows, services, days, service) {
  const n = Math.min(7, Math.floor(days.length / 2));
  const groups = services
    .filter((s) => !service || s === service)
    .map((name) => {
      const list = rows.filter((r) => r.service === name);
      const before = stats(
        list.filter((r) => days.slice(-2 * n, -n).includes(r.date)),
      ).rate;
      const after = stats(
        list.filter((r) => days.slice(-n).includes(r.date)),
      ).rate;
      return {
        name,
        ...stats(list),
        before,
        after,
        change: n && before != null && after != null ? after - before : null,
        count: list.length,
        region: list[0]?.region,
        latency: list.at(-1)?.date === days.at(-1) ? list.at(-1).p95_ms : null,
      };
    })
    .sort((a, b) => b.rate - a.rate);
  const worst = groups
    .filter((g) => g.change > 0)
    .sort((a, b) => b.change - a.change)[0];
  return { groups, worst, windowDays: n };
}
