// This File is under use
import test from 'node:test';
import assert from 'node:assert/strict';
import { MockTerminalTransport, TerminalTransport } from './transport.js';

test('unconfigured transport fails closed', async () => {
  const transport = new TerminalTransport();
  await assert.rejects(() => transport.connect('account-1'), /not configured/);
  await assert.rejects(() => transport.sendMessage('account-1', 'chat-1', '/help'), /not configured/);
});

test('mock transport stores messages separately by account', async () => {
  const transport = new MockTerminalTransport();
  await transport.connect('account-1');
  await transport.connect('account-2');

  const sent = await transport.sendMessage('account-1', 'bot-chat', '/help');
  assert.equal(sent.text, '/help');
  assert.deepEqual(await transport.getUpdates('account-1', '0'), [sent]);
  assert.deepEqual(await transport.getUpdates('account-2', '0'), []);
});

test('mock transport enforces connection and message validation', async () => {
  const transport = new MockTerminalTransport();
  await assert.rejects(
    () => transport.sendMessage('account-1', 'bot-chat', '/start'),
    /not connected/
  );
  await transport.connect('account-1');
  await assert.rejects(
    () => transport.sendMessage('account-1', 'bot-chat', '   '),
    /1–4096/
  );
  await assert.rejects(
    () => transport.getUpdates('account-1', '-1'),
    /cursor/
  );
  await transport.disconnect('account-1');
  await assert.rejects(
    () => transport.getUpdates('account-1', '0'),
    /not connected/
  );
});
