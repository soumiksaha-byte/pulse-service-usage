import React, { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
export default function App() {
  const [data, setData] = useState();
  useEffect(() => {
    fetch("/api/usage")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);
  if (!data?.length)
    return (
      <main>
        {data === undefined
          ? "Loading usage…"
          : "Usage unavailable. Check the Spring Boot server and refresh."}
      </main>
    );
  return <Dashboard data={data} />;
}
