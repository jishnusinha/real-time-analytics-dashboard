const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:4000/ws';

class SocketClient {
  constructor() {
    this.subscribers = new Set();
    this.statusSubscribers = new Set();
    this.ws = null;
    this.status = 'disconnected';
    this.reconnectDelay = 1000;
    this.maxReconnectDelay = 10000;
    this.connect();
  }

  setStatus(status) {
    this.status = status;
    this.statusSubscribers.forEach((cb) => cb(status));
  }

  connect() {
    this.setStatus('connecting');

    this.ws = new WebSocket(WS_URL);

    this.ws.onopen = () => {
      this.setStatus('connected');
      this.reconnectDelay = 1000;
    };

    this.ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        this.subscribers.forEach((cb) => cb(data));
      } catch (err) {
        console.error('Failed to parse WebSocket message', err);
      }
    };

    this.ws.onclose = () => {
      this.setStatus('reconnecting');
      setTimeout(() => {
        this.reconnectDelay = Math.min(this.reconnectDelay * 2, this.maxReconnectDelay);
        this.connect();
      }, this.reconnectDelay);
    };

    this.ws.onerror = (err) => {
      console.error('WebSocket error', err);
    };
  }

  subscribe(cb) {
    this.subscribers.add(cb);
    return () => this.subscribers.delete(cb);
  }

  subscribeStatus(cb) {
    this.statusSubscribers.add(cb);
    cb(this.status);
    return () => this.statusSubscribers.delete(cb);
  }
}

const socketClient = new SocketClient();

export function subscribeToMessages(cb) {
  return socketClient.subscribe(cb);
}

export function subscribeToConnectionStatus(cb) {
  return socketClient.subscribeStatus(cb);
}

