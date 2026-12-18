import "./ServiceTable.css";
import React from "react";
import { Search } from "lucide-react";
import { percent, number, money } from "../utils/format";
export default function ServiceTable({ groups, days, query, search, select }) {
  const visible = groups.filter((g) =>
    [g.name, g.region].join(" ").includes(query.trim().toLowerCase()),
  );
  return (
    <section className="table">
      <div className="row">
        <h2>Service breakdown</h2>
        <label>
          <Search size={16} />
          <input
            type="search"
            placeholder="Search service or region"
            aria-label="Search breakdown"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {[
                "Service",
                "Days",
                "Requests",
                "Error rate ↓",
                "End-date p95",
                "Cost (USD)",
              ].map((t) => (
                <th key={t}>{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((g) => (
              <tr key={g.name}>
                <td>
                  <button
                    onClick={() => {
                      select(g.name);
                      search("");
                    }}
                  >
                    {g.name}
                  </button>{" "}
                  {g.region}
                </td>
                <td>
                  {g.count}/{days.length}
                </td>
                <td>{g.count ? number(g.requests) : "—"}</td>
                <td>
                  <strong>{percent(g.rate)}</strong>
                </td>
                <td>{g.latency == null ? "—" : number(g.latency) + " ms"}</td>
                <td>{money(g.cost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!visible.length && <p>No matching services.</p>}
    </section>
  );
}
