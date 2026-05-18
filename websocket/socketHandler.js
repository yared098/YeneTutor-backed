

const joinHandler = require("../handlers/joinHandler");
const strokeHandler = require("../handlers/strokeHandler");
const eraseHandler = require("../handlers/eraseHandler");
const clearHandler = require("../handlers/clearHandler");
const contentHandler = require("../handlers/contentHandler");
const strokeLiveHandler = require("../handlers/strokeLiveHandler");
const {
  rooms,
  roomHistory,
  sharedContent,
} = require("./roomManager");

module.exports = function socketHandler(ws) {
  console.log("🔥 Client connected at:", new Date().toISOString());

  // =========================
  // MESSAGE HANDLER
  // =========================
  ws.on("message", (msg) => {
    try {
      const data = JSON.parse(msg);

      console.log("📩 Message received:", data.type);

      switch (data.type) {
        case "join":
          console.log("👥 JOIN EVENT");
          return joinHandler(ws, data);

        case "stroke":
          console.log("✏️ STROKE EVENT");
          return strokeHandler(ws, data);
        case "stroke_live":
         return strokeLiveHandler(ws, data);

        case "erase":
          console.log("🧽 ERASE EVENT");
          return eraseHandler(ws, data);

        case "clear_board":
          console.log("🧹 CLEAR BOARD EVENT");
          return clearHandler(ws);

        case "share_content":
          console.log("📦 SHARE CONTENT EVENT");
          return contentHandler(ws, data);

        default:
          console.log("⚠️ Unknown message type:", data.type);
      }
    } catch (error) {
      console.error("❌ Invalid websocket message:", error.message);
    }
  });

  // =========================
  // CONNECTION CLOSE
  // =========================
  ws.on("close", () => {
    const roomId = ws.roomId;

    console.log("❌ Client disconnected:", new Date().toISOString());

    if (!roomId || !rooms[roomId]) return;

    rooms[roomId].delete(ws);

    if (rooms[roomId].size === 0) {
      delete rooms[roomId];
      delete roomHistory[roomId];
      delete sharedContent[roomId];
    }

    console.log(`🚪 Room cleaned: ${roomId}`);
  });

  // =========================
  // ERROR HANDLING (IMPORTANT)
  // =========================
  ws.on("error", (err) => {
    console.log("💥 WebSocket error:", err.message);
  });
};