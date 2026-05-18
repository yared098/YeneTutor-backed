const broadcast = require("../websocket/broadcast");
const { roomHistory } = require("../websocket/roomManager");

module.exports = function strokeHandler(ws, data) {
  const roomId = ws.roomId;
  if (!roomId) return;

  if (!roomHistory[roomId]) {
    roomHistory[roomId] = [];
  }

  roomHistory[roomId].push({
    type: "stroke",
    data: data.data,
    role: ws.role,
  });

  broadcast(roomId, {
    type: "stroke",
    data: data.data,
    role: ws.role,
  }, ws);

  ws.send(JSON.stringify({
    type: "ack",
  }));
};