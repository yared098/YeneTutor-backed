const broadcast = require("../websocket/broadcast");
const { roomHistory } = require("../websocket/roomManager");

module.exports = function clearHandler(ws) {
  const roomId = ws.roomId;
  if (!roomId) return;

  // clear saved strokes
  roomHistory[roomId] = [];

  // notify all users
  broadcast(roomId, {
    type: "clear_board",
  });
};