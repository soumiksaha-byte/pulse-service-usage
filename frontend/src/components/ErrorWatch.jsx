import "./ErrorWatch.css";
import React from "react";
import { Activity, ArrowUpRight } from "lucide-react";
import { percent } from "../utils/format";
export default function ErrorWatch({
  worst,
  windowDays: n,
  service,
  onInspect,
}) {
  return (
    <aside>
      <strong>
        <Activity size={18} /> Error watch
      </strong>
      {worst ? (
        <>
          <h2>{worst.name}</h2>
          <b>+{worst.change.toFixed(2)} pp</b>
          <p>
            Error rate rose from {percent(worst.before)} to{" "}
            {percent(worst.after)} over the last {n} {n === 1 ? "day" : "days"}{" "}
            compared with the preceding {n}.
          </p>
          <button onClick={onInspect}>
            {service ? "All services" : "Inspect service"}{" "}
            <ArrowUpRight size={16} />
          </button>
        </>
      ) : (
        <p>
          {n
            ? "No increase detected among comparable services."
            : "Select at least two days to compare rates."}
        </p>
      )}
    </aside>
  );
}
