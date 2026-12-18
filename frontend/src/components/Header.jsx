import "./Header.css";
import React from "react";
import { Activity, Database } from "lucide-react";
export default function Header() {
  return (
    <header className="row">
      <b>
        <Activity /> Pulse
      </b>
      <details>
        <summary>
          <Database size={15} /> Data notes
        </summary>
        <section>
          October 2026 · 239 of 240 service-days. Removed an exact payments-api
          duplicate on Oct 12. On Oct 19 the conflicting Payments-API row is
          excluded and web-gateway is missing. Search cost on Oct 9 was negative
          and omitted. Missing p95 values for media-resize on Oct 5 and auth-api
          on Oct 15 remain unknown. Rates use total errors divided by total
          requests.
        </section>
      </details>
    </header>
  );
}
