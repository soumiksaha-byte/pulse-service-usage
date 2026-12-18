export const number = (n) => n.toLocaleString("en-US");
export const percent = (n) => (n == null ? "—" : n.toFixed(2) + "%");
export const money = (n) =>
  n == null
    ? "—"
    : "$" +
      n.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
export const dateLabel = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
