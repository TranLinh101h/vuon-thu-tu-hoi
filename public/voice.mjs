export function createVoice({ send, state }) {
  let stream;
  let generation = 0;
  let pending = false;
  let ownId;
  let iceServers = [];
  const peers = new Map();

  function removePeer(id) {
    const item = peers.get(id);
    if (!item) return;
    peers.delete(id);
    item.connection.close();
    item.audio.pause();
    item.audio.srcObject = null;
  }

  function stop(notify = true) {
    generation++;
    pending = false;
    for (const id of peers.keys()) removePeer(id);
    if (stream) {
      if (notify) send('voice', { enabled: false });
      for (const track of stream.getTracks()) track.stop();
    }
    stream = undefined;
    state('off', 'Chat chữ');
  }

  async function toggle(id) {
    if (stream || pending) return stop();
    if (!navigator.mediaDevices?.getUserMedia || !globalThis.RTCPeerConnection) {
      state('off', 'Cần trình duyệt hỗ trợ mic và trang HTTPS.');
      return;
    }
    const attempt = ++generation;
    ownId = id;
    pending = true;
    state('pending', 'Đang xin quyền dùng mic…');
    try {
      const opened = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true } });
      if (attempt !== generation) {
        opened.getTracks().forEach(track => track.stop());
        return;
      }
      stream = opened;
      pending = false;
      for (const track of opened.getTracks()) track.addEventListener('ended', () => {
        if (stream === opened) stop();
      });
      if (!send('voice', { enabled: true })) {
        stop();
        state('off', 'Đang mất kết nối.');
      } else state('on', 'Mic đang bật · chờ bạn cùng bật');
    } catch {
      if (attempt !== generation) return;
      pending = false;
      state('off', 'Không mở được mic. Kiểm tra quyền của trang.');
    }
  }

  function report() {
    if (!stream) return;
    const connected = [...peers.values()].filter(item => item.connection.connectionState === 'connected').length;
    const blocked = [...peers.values()].some(item => item.blocked);
    const failed = [...peers.values()].some(item => ['failed', 'disconnected'].includes(item.connection.connectionState));
    state('on', blocked ? 'Chạm Bật loa để nghe.' : connected ? 'Mic đang bật · ' + connected + ' kết nối' :
      failed ? 'Chưa kết nối giọng nói. Thử tắt/bật mic.' :
      peers.size ? 'Đang kết nối giọng nói…' : 'Mic đang bật · chờ bạn cùng bật', blocked);
  }

  function createPeer(id) {
    const connection = new RTCPeerConnection({ iceServers });
    const audio = document.createElement('audio');
    audio.autoplay = true;
    const item = { connection, audio, candidates: [], queue: Promise.resolve(), blocked: false };
    peers.set(id, item);
    for (const track of stream.getAudioTracks()) connection.addTrack(track, stream);
    connection.onicecandidate = ({ candidate }) => {
      if (candidate && peers.get(id) === item) send('voice-signal', { target: id, candidate: candidate.toJSON() });
    };
    connection.ontrack = ({ streams, track }) => {
      audio.srcObject = streams[0] ?? new MediaStream([track]);
      audio.play().catch(() => { item.blocked = true; report(); });
    };
    connection.onconnectionstatechange = report;
    return item;
  }

  function enqueue(id, operation) {
    const item = peers.get(id);
    if (!item) return;
    item.queue = item.queue.then(async () => {
      if (peers.get(id) === item) await operation(item);
    }).catch(() => {
      if (peers.get(id) === item) state('on', 'Chưa kết nối giọng nói. Thử tắt/bật mic.');
    });
  }

  function publishDescription(id, item) {
    if (peers.get(id) === item) {
      const { type, sdp } = item.connection.localDescription;
      send('voice-signal', { target: id, description: { type, sdp } });
    }
  }

  function receive(event) {
    if (!stream) return;
    if (event.type === 'voice-peers') {
      iceServers = event.iceServers;
      for (const id of peers.keys()) if (!event.peers.includes(id)) removePeer(id);
      for (const id of event.peers) {
        if (id === ownId || peers.has(id)) continue;
        createPeer(id);
        if (ownId < id) enqueue(id, async item => {
          await item.connection.setLocalDescription(await item.connection.createOffer());
          publishDescription(id, item);
        });
      }
      report();
    } else enqueue(event.from, async item => {
      const { connection, candidates } = item;
      if (event.description) {
        await connection.setRemoteDescription(event.description);
        while (candidates.length) await connection.addIceCandidate(candidates.shift());
        if (event.description.type === 'offer') {
          await connection.setLocalDescription(await connection.createAnswer());
          publishDescription(event.from, item);
        }
      } else if (event.candidate) {
        if (connection.remoteDescription) await connection.addIceCandidate(event.candidate);
        else if (candidates.length < 64) candidates.push(event.candidate);
      }
    });
  }

  function listen() {
    for (const item of peers.values()) item.audio.play().then(() => {
      item.blocked = false;
      report();
    }).catch(() => {});
  }

  return { toggle, receive, stop, listen };
}
