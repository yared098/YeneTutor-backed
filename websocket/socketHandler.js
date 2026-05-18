const joinHandler = require("../handlers/joinHandler");
const strokeHandler = require("../handlers/strokeHandler");
const eraseHandler = require("../handlers/eraseHandler");
const clearHandler = require("../handlers/clearHandler");
const contentHandler = require("../handlers/contentHandler");

const {
  rooms,
  roomHistory,
  sharedContent,
} = require("./roomManager");

module.exports = function socketHandler(ws) {
  console.log("Client connected");

  ws.on("message", (msg) => {
    try {
      const data = JSON.parse(msg);

      switch (data.type) {
        case "join":
          return joinHandler(ws, data);

        case "stroke":
          return strokeHandler(ws, data);

        case "erase":
          return eraseHandler(ws, data);

        case "clear_board":
          return clearHandler(ws);

        case "share_content":
          return contentHandler(ws, data);

        default:
          console.log("Unknown message type:", data.type);
          return;
      }
    } catch (error) {
      console.error("Invalid websocket message:", error.message);
    }
  });

  ws.on("close", () => {
    const roomId = ws.roomId;

    if (!roomId || !rooms[roomId]) return;

    rooms[roomId].delete(ws);

    if (rooms[roomId].size === 0) {
      delete rooms[roomId];
      delete roomHistory[roomId];
      delete sharedContent[roomId];
    }

    console.log(`Disconnected from room ${roomId}`);
  });
};