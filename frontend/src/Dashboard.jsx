import "./Dashboard.css";
import React, { useState } from "react";
import { Layers, TriangleAlert, DollarSign } from "lucide-react";
import { stats, summarizeServices } from "./utils/usage";
import { number, percent, money } from "./utils/format";
import TrendChart from "./components/TrendChart";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ErrorWatch from "./components/ErrorWatch";
import ServiceTable from "./components/ServiceTable";
import MetricCards from "./components/MetricCards";

export default function Dashboard({ data }) {
  const allDays = [...new Set(data.map((r) => r.date))].sort();
  const services = [...new Set(data.map((r) => r.service))].sort();
  const first = allDays[0],
    last = allDays.at(-1);
  const [start, setStart] = useState(first),
    [end, setEnd] = useState(last);
  const [service, select] = useState(""),
    [query, search] = useState(""),
    [metric, pick] = useState("rate");
  const days = allDays.filter((d) => d >= start && d <= end);
  const rows = data.filter(
    (r) => days.includes(r.date) && (!service || r.service === service),
  );
  const totals = stats(rows);
  const { groups, worst, windowDays } = summarizeServices(
    rows,
    services,
    days,
    service,
  );
  const cards = [
    [
      "requests",
      "Total requests",
      Layers,
      number,
      "#3264ce",
      number(rows.length) + " service-days recorded",
    ],
    [
      "rate",
      "Error rate",
      TriangleAlert,
      percent,
      "#087e72",
      number(totals.errors) + " failed requests",
    ],
    [
      "cost",
      "Recorded cost",
      DollarSign,
      money,
      "#8053bc",
      rows.some((r) => r.cost_usd == null)
        ? "Excludes 1 unverified charge"
        : "USD · recorded rows",
    ],
  ];
  const current = cards.find((c) => c[0] === metric);
  function reset() {
    select("");
    setStart(first);
    setEnd(last);
    search("");
  }
  function inspect() {
    select(service ? "" : worst.name);
    pick("rate");
    search("");
  }
  return (
    <main>
      <Header />
      <Filters
        services={services}
        service={service}
        select={select}
        first={first}
        last={last}
        start={start}
        end={end}
        setStart={setStart}
        setEnd={setEnd}
        onReset={reset}
      />
      {!rows.length ? (
        <section>No records for this selection.</section>
      ) : (
        <>
          <MetricCards
            cards={cards}
            metric={metric}
            pick={pick}
            totals={totals}
          />
          <div className="middle">
            <TrendChart
              days={days}
              rows={rows}
              metric={metric}
              format={current[3]}
              color={current[4]}
            />
            <ErrorWatch
              worst={worst}
              windowDays={windowDays}
              service={service}
              onInspect={inspect}
            />
          </div>
          <ServiceTable
            groups={groups}
            days={days}
            query={query}
            search={search}
            select={select}
          />
        </>
      )}
    </main>
  );
}
