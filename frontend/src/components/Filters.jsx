import "./Filters.css";
import React from "react";

export default function Filters({
  services,
  service,
  select,
  first,
  last,
  start,
  end,
  setStart,
  setEnd,
  onReset,
}) {
  return (
    <div className="row title">
      <h1>Service overview</h1>
      <div className="filters">
        <select
          aria-label="Service"
          value={service}
          onChange={(e) => select(e.target.value)}
        >
          <option value="">All services</option>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <input
          aria-label="From"
          type="date"
          min={first}
          max={end}
          value={start}
          onChange={(e) => {
            if (e.target.validity.valid) setStart(e.target.value || first);
          }}
        />{" "}
        –
        <input
          aria-label="Through"
          type="date"
          min={start}
          max={last}
          value={end}
          onChange={(e) => {
            if (e.target.validity.valid) setEnd(e.target.value || last);
          }}
        />
        <button onClick={onReset}>Reset</button>
      </div>
    </div>
  );
}
