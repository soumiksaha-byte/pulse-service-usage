import "./TrendChart.css";
import React from "react";
import { useState } from "react";
import { stats } from "../utils/usage";
import { dateLabel, percent } from "../utils/format";
export default function TrendChart({ days, rows, metric, format, color }) {
  const [hover, setHover] = useState(null);
  const values = days.map(
    (d) => stats(rows.filter((r) => r.date === d))[metric],
  );
  const top = Math.max(...values) * 1.15 || 1;
  const x = (i) => (days.length === 1 ? 400 : (800 * i) / (days.length - 1));
  const y = (v) => 156 - (150 * v) / top;
  const active = hover != null && hover < days.length ? hover : days.length - 1;
  const path = values
    .map((v, i) =>
      v == null ? "" : (values[i - 1] == null ? "M" : "L") + x(i) + " " + y(v),
    )
    .join(" ");
  return (
    <section className="chart">
      <div className="row">
        <h2>Daily {metric === "rate" ? "error rate" : metric}</h2>
        <strong>
          {dateLabel(days[active])} · {format(values[active])}
        </strong>
      </div>
      <div className="plot">
        {[1, 0.75, 0.5, 0.25, 0].map((f) => (
          <small key={f} style={{ top: (156 - 150 * f) / 1.6 + "%" }}>
            {metric === "rate"
              ? percent(top * f)
              : (metric === "cost" ? "$" : "") +
                Intl.NumberFormat("en", {
                  notation: "compact",
                  maximumFractionDigits: 2,
                }).format(top * f)}
          </small>
        ))}
        <svg
          viewBox="0 0 800 160"
          preserveAspectRatio="none"
          onPointerLeave={() => setHover(null)}
          onPointerMove={(e) => {
            const b = e.currentTarget.getBoundingClientRect();
            setHover(
              Math.round(((e.clientX - b.left) / b.width) * (days.length - 1)),
            );
          }}
        >
          <defs>
            <linearGradient id="shade" x2="0" y2="1">
              <stop stopColor={color} stopOpacity=".23" />
              <stop offset="1" stopColor={color} stopOpacity=".01" />
            </linearGradient>
          </defs>
          {values.every((v) => v != null) && (
            <path d={path + " L800 156 L0 156 Z"} fill="url(#shade)" />
          )}
          <path
            d={path}
            fill="none"
            stroke={color}
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
          {values.map(
            (v, i) =>
              v != null && (
                <circle
                  key={i}
                  cx={x(i)}
                  cy={y(v)}
                  r={active === i ? 5 : 2}
                  fill={color}
                />
              ),
          )}
        </svg>
        <footer>
          {days.map(
            (d, i) =>
              i % Math.ceil(days.length / 6) === 0 && (
                <span key={d} style={{ left: x(i) / 8 + "%" }}>
                  {dateLabel(d)}
                </span>
              ),
          )}
        </footer>
      </div>
    </section>
  );
}
