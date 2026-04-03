const express = require("express");
const cors = require("cors");
const { WebSocketServer } = require("ws");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 4000;

// WebSocket server
const wss = new WebSocketServer({ port: 4001 });

function broadcast(data) {
  wss.clients.forEach(client => {
    if (client.readyState === 1) {
      client.send(JSON.stringify(data));
    }
  });
}

// Fake live data loop (replace with real APIs later)
setInterval(() => {
  const pick = {
    player: "Stephen Curry",
    bet: "Over 24.5 Points",
    ev: (Math.random() * 10).toFixed(2)
  };

  broadcast({
    picks: [pick],
    alerts: [pick]
  });

}, 3000);

app.get("/", (req, res) => {
  res.send("Pablos Analytics Backend Running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
