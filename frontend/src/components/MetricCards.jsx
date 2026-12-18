import "./MetricCards.css";
import React from "react";

export default function MetricCards({ cards, metric, pick, totals }) {
  return (
    <div className="cards">
      {cards.map(([key, label, Icon, fmt, color, note]) => (
        <button
          key={key}
          aria-pressed={key === metric}
          style={{ "--accent": color }}
          onClick={() => pick(key)}
        >
          <Icon />
          <span>{label}</span>
          <b>{fmt(totals[key])}</b>
          {note}
        </button>
      ))}
    </div>
  );
}
