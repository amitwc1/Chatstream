const matchmaking = require('../services/matchmaking');

function registerSocketHandlers(io) {
  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    const broadcastCount = () => {
      io.emit('online_count', io.engine.clientsCount);
    };
    broadcastCount();

    // --- Matchmaking ---
    socket.on('join_queue', () => {
      const match = matchmaking.addToQueue(socket.id);
      if (match) {
        io.to(match.initiator).emit('match_found', { role: 'initiator', partnerId: match.receiver });
        io.to(match.receiver).emit('match_found', { role: 'receiver', partnerId: match.initiator });
      } else {
        socket.emit('waiting');
      }
    });

    socket.on('cancel_search', () => {
      matchmaking.removeFromQueue(socket.id);
    });

    // --- WebRTC Signaling ---
    socket.on('offer', ({ offer, to }) => {
      io.to(to).emit('receive_offer', { offer, from: socket.id });
    });

    socket.on('answer', ({ answer, to }) => {
      io.to(to).emit('receive_answer', { answer, from: socket.id });
    });

    socket.on('ice_candidate', ({ candidate, to }) => {
      io.to(to).emit('ice_candidate', { candidate, from: socket.id });
    });

    // --- Chat ---
    socket.on('send_message', ({ message }) => {
      const partnerId = matchmaking.getPartner(socket.id);
      if (partnerId) {
        const sanitized = message.slice(0, 500);
        io.to(partnerId).emit('receive_message', {
          message: sanitized,
          from: 'stranger',
          timestamp: Date.now(),
        });
        socket.emit('receive_message', {
          message: sanitized,
          from: 'you',
          timestamp: Date.now(),
        });
      }
    });

    // --- Skip / Next ---
    socket.on('skip_user', () => {
      const partnerId = matchmaking.unpair(socket.id);
      if (partnerId) {
        io.to(partnerId).emit('partner_disconnected');
      }
      const match = matchmaking.addToQueue(socket.id);
      if (match) {
        io.to(match.initiator).emit('match_found', { role: 'initiator', partnerId: match.receiver });
        io.to(match.receiver).emit('match_found', { role: 'receiver', partnerId: match.initiator });
      } else {
        socket.emit('waiting');
      }
    });

    // --- Stop ---
    socket.on('stop_chat', () => {
      const partnerId = matchmaking.unpair(socket.id);
      if (partnerId) {
        io.to(partnerId).emit('partner_disconnected');
      }
      matchmaking.removeFromQueue(socket.id);
      socket.emit('chat_stopped');
    });

    // --- Report ---
    socket.on('report_user', ({ reason }) => {
      const partnerId = matchmaking.getPartner(socket.id);
      if (partnerId) {
        console.log(`Report: ${socket.id} reported ${partnerId} for: ${reason}`);
        socket.emit('report_received');
      }
    });

    // --- Disconnect ---
    socket.on('disconnect', () => {
      const partnerId = matchmaking.disconnect(socket.id);
      if (partnerId) {
        io.to(partnerId).emit('partner_disconnected');
      }
      broadcastCount();
      console.log(`User disconnected: ${socket.id}`);
    });
  });
}

module.exports = { registerSocketHandlers };
