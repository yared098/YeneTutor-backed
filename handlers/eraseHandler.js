const broadcast = require("../websocket/broadcast");
const { roomHistory } = require("../websocket/roomManager");

module.exports = function eraseHandler(ws, data) {
  const roomId = ws.roomId;
  if (!roomId || !roomHistory[roomId]) return;

  const strokeId = data.strokeId;

  // remove stroke from history
  roomHistory[roomId] = roomHistory[roomId].filter(
    (item) => item.data.id !== strokeId
  );

  // notify all clients
  broadcast(roomId, {
    type: "erase",
    strokeId: strokeId,
  });
};