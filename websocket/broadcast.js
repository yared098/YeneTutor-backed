const { rooms } = require("./roomManager");

function broadcast(roomId, message, excludeWs = null) {
  const room = rooms[roomId];
  if (!room) return;

  room.forEach((client) => {
    if (
      client !== excludeWs &&
      client.readyState === 1
    ) {
      client.send(JSON.stringify(message));
    }
  });
}

module.exports = broadcast;