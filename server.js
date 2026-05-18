// const express = require("express");
// const http = require("http");
// const WebSocket = require("ws");
// const socketHandler = require("./websocket/socketHandler");

// const app = express();
// const server = http.createServer(app);
// const wss = new WebSocket.Server({ server });

// // wss.on("connection", (ws) => {
// //   socketHandler(ws);
// // }); 

// wss.on("connection", (ws, req) => {
//   console.log("🔥 RAW CONNECTION FROM:", req.socket.remoteAddress);
//   socketHandler(ws);
// });

// server.listen(8000, "0.0.0.0", () => {
//   console.log("Server running on port 8000");
// }); 

const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const socketHandler = require("./websocket/socketHandler");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// =========================
// CONNECTION TRACKING
// =========================
wss.on("connection", (ws, req) => {
  const ip = req.socket.remoteAddress;

  console.log("\n==================================");
  console.log("🔥 NEW CLIENT CONNECTED");
  console.log("🌍 IP:", ip);
  console.log("⏰ Time:", new Date().toISOString());
  console.log("==================================\n");

  // attach debug info
  ws.ip = ip;
  ws.connectedAt = Date.now();

  // forward to main handler
  socketHandler(ws);

  // =========================
  // LOG DISCONNECT
  // =========================
  ws.on("close", () => {
    const duration = ((Date.now() - ws.connectedAt) / 1000).toFixed(2);

    console.log("\n❌ CLIENT DISCONNECTED");
    console.log("🌍 IP:", ws.ip);
    console.log("⏱ Duration:", duration + "s");
    console.log("⏰ Time:", new Date().toISOString());
    console.log("==================================\n");
  });

  // =========================
  // LOG RAW MESSAGES (DEBUG MODE)
  // =========================
  ws.on("message", (msg) => {
    try {
      const data = JSON.parse(msg);

      console.log("\n📩 RAW MESSAGE RECEIVED");
      console.log("Type:", data.type);
      console.log("Room:", data.roomId || "NO ROOM");
      console.log("Time:", new Date().toISOString());
      console.log("==================================\n");
    } catch (err) {
      console.log("❌ Invalid JSON message received");
    }
  });

  // =========================
  // ERROR TRACKING
  // =========================
  ws.on("error", (err) => {
    console.log("\n💥 WEBSOCKET ERROR");
    console.log("IP:", ws.ip);
    console.log("Message:", err.message);
    console.log("==================================\n");
  });
});

server.listen(8000, "0.0.0.0", () => {
  console.log("\n🚀 SERVER STARTED");
  console.log("📡 Port: 8000");
  console.log("🌐 Listening on: 0.0.0.0");
  console.log("==================================\n");
});