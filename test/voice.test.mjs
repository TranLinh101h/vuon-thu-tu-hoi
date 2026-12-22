import test from 'node:test';
import assert from 'node:assert/strict';
import { setTimeout as wait } from 'node:timers/promises';
import { createVoice } from '../public/voice.mjs';

test('audio signaling sends one offer, queues early ICE, and releases the microphone on exit', async context => {
  const signals = [];
  const calls = [];
  const track = Object.assign(new EventTarget(), { stop: () => calls.push('mic-off') });
  const stream = { getTracks: () => [track], getAudioTracks: () => [track] };
  const mocked = {
    navigator: { mediaDevices: { getUserMedia: async options => {
      assert.ok(options.audio);
      assert.equal(options.video, undefined);
      return stream;
    } } },
    document: { createElement: () => ({ pause: () => {}, play: async () => {} }) },
    RTCPeerConnection: class {
      addTrack() { calls.push('add-track'); }
      async createOffer() { return { type: 'offer', sdp: 'audio-offer' }; }
      async setLocalDescription(description) { this.localDescription = description; }
      async setRemoteDescription(description) { this.remoteDescription = description; calls.push('remote'); }
      async addIceCandidate() { assert.ok(this.remoteDescription); calls.push('ice'); }
      close() { calls.push('close'); }
    },
  };
  for (const [key, value] of Object.entries(mocked)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    context.after(() => original ? Object.defineProperty(globalThis, key, original) : delete globalThis[key]);
  }

  const voice = createVoice({ send: (type, body) => { signals.push({ type, ...body }); return true; }, state: () => {} });
  await voice.toggle('a');
  voice.receive({ type: 'voice-peers', peers: ['a', 'b'], iceServers: [] });
  voice.receive({ type: 'voice-signal', from: 'b', candidate: { candidate: 'example' } });
  voice.receive({ type: 'voice-signal', from: 'b', description: { type: 'answer', sdp: 'audio-answer' } });
  await wait(0);
  assert.deepEqual(calls.slice(0, 3), ['add-track', 'remote', 'ice']);
  assert.equal(signals.filter(signal => signal.description?.type === 'offer').length, 1);
  voice.stop();
  assert.deepEqual(calls.slice(-2), ['close', 'mic-off']);
  assert.deepEqual(signals.at(-1), { type: 'voice', enabled: false });
});
