# Pulse

Open backend/pom.xml as a Maven project in IntelliJ. Select JDK 21 and run dev.pulse.PulseApplication. Alternatively, from backend in PowerShell run

```powershell
$env:JAVA_HOME='C:\Program Files\Java\jdk-21'
mvn.cmd test
mvn.cmd spring-boot:run
```

Open frontend in VS Code with Node 22.17 or later. In its terminal run

```powershell
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:5173. Vite proxies /api to port 8080. Start only one instance of each server. Use npm.cmd run build for a production bundle. A deployed frontend needs the same /api proxy.

GET /api/usage returns cleaned daily rows. GET /api/usage?service=search filters by service. The original JSON is bundled in backend/src/main/resources. No database is needed.

Choose a metric to switch the chart. Service and inclusive dates apply to the whole page. Search narrows the table only. Error watch ranks increases in percentage points using two adjacent equal windows of up to seven days each. Rates use summed errors divided by summed requests. End-date p95 is the reported daily value.

## October data decisions

- Count the identical Oct 12 payments-api row once.
- Keep the canonical payments-api row on Oct 19 and exclude the conflicting Payments-API row. Confirm its ownership before assigning the 588,035 requests to any service. Web-gateway has no record that day. Totals reflect available data.
- Omit the negative Oct 9 search cost pending confirmation of a possible credit. Keep the traffic.
- Preserve unknown p95 on Oct 5 for media-resize and Oct 15 for auth-api. Dashes indicate unavailable values.
- The notes and regression assertions describe this fixed export. Review them when replacing the file.
