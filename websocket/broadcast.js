const { rooms } = require("./roomManager");

function broadcast(roomId, message, excludeWs = null) {
  const room = rooms[roomId];
  if (!room) return;

  const data = JSON.stringify(message);

  room.forEach(client => {
    if (client !== excludeWs && client.readyState === 1) {
      client.send(data);
    }
  });
}
module.exports = broadcast;