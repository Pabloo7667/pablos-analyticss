import React from "react";
import useLiveData from "./useLiveData";

function App() {
  const data = useLiveData();

  return (
    <div style={{ background: "#0b0f14", color: "white", minHeight: "100vh", padding: 20 }}>
      <h1>🔥 Pablos Analytics</h1>

      <h2>Live Picks</h2>

      {data.picks?.map((p, i) => (
        <div key={i} style={{ marginBottom: 10 }}>
          <div>{p.player}</div>
          <div>{p.bet}</div>
          <div style={{ color: "#00ff9f" }}>EV +{p.ev}%</div>
        </div>
      ))}
    </div>
  );
}

export default App;
