;  
const broadcast = require("../websocket/broadcast");
const {
  rooms,
  roomHistory,
  sharedContent,
} = require("../websocket/roomManager");

module.exports = function joinHandler(ws, data) {
  const roomId = data.roomId;
  const role = data.role || "student";

  if (!roomId) {
    console.log("❌ joinHandler: missing roomId");
    return;
  }

  ws.roomId = roomId;
  ws.role = role;

  // 🔥 Create room if not exists
  if (!rooms[roomId]) {
    rooms[roomId] = new Set();
  }

  // 🔥 Add client to room
  rooms[roomId].add(ws);

  console.log(`👥 ${role} joined room: ${roomId}`);

  // 🔥 Send previous drawing history (if exists)
  if (roomHistory[roomId] && roomHistory[roomId].length > 0) {
    ws.send(
      JSON.stringify({
        type: "history",
        data: roomHistory[roomId],
      })
    );
  }

  // 🔥 Send shared content (if exists)
  if (sharedContent[roomId]) {
    ws.send(
      JSON.stringify({
        type: "shared_content",
        data: sharedContent[roomId],
      })
    );
  }

  // 🔥 Notify others in room (SAFE broadcast)
  if (typeof broadcast === "function") {
    broadcast(
      roomId,
      {
        type: "system",
        message: `${role} joined`,
      },
      ws
    );
  } else {
    console.log("❌ broadcast is not defined or not a function");
  }
};