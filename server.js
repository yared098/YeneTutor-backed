const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const socketHandler = require("./websocket/socketHandler");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  socketHandler(ws);
});

server.listen(8000, () => {
  console.log("Server running on 8000");
});