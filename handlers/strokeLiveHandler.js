const broadcast = require("../websocket/broadcast");

module.exports = function strokeLiveHandler(ws, data) {
  const roomId = ws.roomId;
  if (!roomId) return;

  broadcast(roomId, {
    type: "stroke_live",
    data: data.data, // MUST include color + width
  }, ws);
};