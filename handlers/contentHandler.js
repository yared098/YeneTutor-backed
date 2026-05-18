const broadcast = require("../websocket/broadcast");
const { sharedContent } = require("../websocket/roomManager");

module.exports = function contentHandler(ws, data) {
  const roomId = ws.roomId;
  if (!roomId) return;

  sharedContent[roomId] = data.data;

  broadcast(roomId, {
    type: "shared_content",
    data: data.data,
  });
};