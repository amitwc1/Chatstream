class MatchmakingService {
  constructor() {
    this.queue = [];
    this.pairs = new Map();
  }

  addToQueue(socketId) {
    if (this.pairs.has(socketId)) return null;
    if (this.queue.includes(socketId)) return null;

    if (this.queue.length > 0) {
      const partnerId = this.queue.shift();
      if (partnerId === socketId) return null;

      this.pairs.set(socketId, partnerId);
      this.pairs.set(partnerId, socketId);

      return { initiator: partnerId, receiver: socketId };
    }

    this.queue.push(socketId);
    return null;
  }

  removeFromQueue(socketId) {
    this.queue = this.queue.filter((id) => id !== socketId);
  }

  getPartner(socketId) {
    return this.pairs.get(socketId) || null;
  }

  unpair(socketId) {
    const partnerId = this.pairs.get(socketId);
    if (partnerId) {
      this.pairs.delete(socketId);
      this.pairs.delete(partnerId);
    }
    return partnerId;
  }

  disconnect(socketId) {
    this.removeFromQueue(socketId);
    return this.unpair(socketId);
  }

  getOnlineCount() {
    return this.pairs.size + this.queue.length;
  }
}

module.exports = new MatchmakingService();
