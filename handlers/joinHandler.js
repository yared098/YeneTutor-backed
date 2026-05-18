const broadcast = require("../websocket/broadcast");
const {
  rooms,
  roomHistory,
  sharedContent,
} = require("../websocket/roomManager");

module.exports = function joinHandler(ws, data) {
  const roomId = data.roomId;

  ws.roomId = roomId;
  ws.role = data.role;

  if (!rooms[roomId]) {
    rooms[roomId] = new Set();
  }

  rooms[roomId].add(ws);

  if (roomHistory[roomId]) {
    ws.send(JSON.stringify({
      type: "history",
      data: roomHistory[roomId],
    }));
  }

  if (sharedContent[roomId]) {
    ws.send(JSON.stringify({
      type: "shared_content",
      data: sharedContent[roomId],
    }));
  }

  broadcast(roomId, {
    type: "system",
    message: `${ws.role} joined`,
  }, ws);
};