// This File is under use
/**
 * Transport contract for the TaskHarbor terminal.
 *
 * A real MTProto implementation must be injected by the server. This module
 * intentionally does not import a Telegram SDK or handle login credentials.
 */
export class TerminalTransport {
  async connect(_accountId) {
    throw new Error('Telegram transport is not configured');
  }

  async sendMessage(_accountId, _chatId, _text) {
    throw new Error('Telegram transport is not configured');
  }

  async getUpdates(_accountId, _cursor) {
    throw new Error('Telegram transport is not configured');
  }

  async disconnect(_accountId) {
    throw new Error('Telegram transport is not configured');
  }
}

/**
 * Deterministic in-memory transport for automated tests and UI development.
 * It is not connected to Telegram and must never be used for real user tasks.
 */
export class MockTerminalTransport extends TerminalTransport {
  constructor() {
    super();
    this.connected = new Set();
    this.messages = new Map();
    this.sequence = 0;
  }

  async connect(accountId) {
    this.#requireId(accountId);
    this.connected.add(accountId);
    return { connected: true, accountId, mode: 'mock' };
  }

  async sendMessage(accountId, chatId, text) {
    this.#assertConnected(accountId);
    this.#requireId(chatId);
    if (typeof text !== 'string' || !text.trim() || text.length > 4096) {
      throw new Error('Message must contain 1–4096 characters');
    }
    const message = Object.freeze({
      id: String(++this.sequence),
      accountId,
      chatId,
      direction: 'outgoing',
      text,
      date: new Date().toISOString()
    });
    const list = this.messages.get(accountId) || [];
    list.push(message);
    this.messages.set(accountId, list);
    return message;
  }

  async getUpdates(accountId, cursor = '0') {
    this.#assertConnected(accountId);
    const after = Number(cursor);
    if (!Number.isSafeInteger(after) || after < 0) {
      throw new Error('Invalid message cursor');
    }
    return (this.messages.get(accountId) || [])
      .filter(message => Number(message.id) > after)
      .map(message => ({ ...message }));
  }

  async disconnect(accountId) {
    this.connected.delete(accountId);
    return { connected: false, accountId };
  }

  #assertConnected(accountId) {
    this.#requireId(accountId);
    if (!this.connected.has(accountId)) throw new Error('Telegram session is not connected');
  }

  #requireId(value) {
    if (typeof value !== 'string' || !value.trim()) throw new Error('A valid identifier is required');
  }
}
