// ChatCord – צ'אט, קול, וידאו ושיתוף מסך בלי אימייל
// הרצה: npm install && npm start  →  http://localhost:3000
const express = require('express');
const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { Server } = require('socket.io');

const PORT = process.env.PORT || 3000;
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, 'data.json');
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(path.dirname(DATA_FILE), 'uploads');
const MAX_UPLOAD = 10 * 1024 * 1024; // 10MB לקובץ
const HISTORY = 100;
const KEEP_PER_CHANNEL = 2000;
const MAX_IN_CALL = 10;

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// ---------- אחסון ----------
let db = { users: {}, sessions: {}, servers: {}, messages: {}, dms: {}, files: {} };
try {
  if (fs.existsSync(DATA_FILE)) db = Object.assign(db, JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')));
} catch (e) { console.error('לא הצלחתי לקרוא את data.json:', e.message); }
for (const u of Object.values(db.users)) { u.friends ||= []; u.incoming ||= []; u.outgoing ||= []; }

let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const tmp = DATA_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(db));
    fs.renameSync(tmp, DATA_FILE);
  }, 400);
}

const rid = (n = 10) => crypto.randomBytes(n).toString('base64url');
const COLORS = ['#7c5cff', '#ff4fa3', '#2ed47a', '#ffb020', '#ff5a5f', '#22b8f0', '#a259ff', '#14c9a6', '#ff7a45', '#5b8cff'];
const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 64).toString('hex');
function checkPw(pw, u) {
  const a = Buffer.from(hashPw(pw, u.salt), 'hex'), b = Buffer.from(u.hash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const pub = (u) => u && ({ id: u.id, username: u.username, color: u.color, avatar: u.avatar || null, about: u.about || '' });
const byName = (n) => Object.values(db.users).find(u => u.username.toLowerCase() === String(n).trim().replace(/^@/, '').toLowerCase());

function makeServer(name, ownerId, isLobby = false) {
  const s = {
    id: isLobby ? 'lobby' : rid(8), name, ownerId, invite: rid(5), isLobby,
    members: ownerId ? [ownerId] : [],
    channels: [
      { id: rid(8), name: 'כללי', type: 'text' },
      { id: rid(8), name: 'מדיה', type: 'text' },
      { id: rid(8), name: 'לאונג׳', type: 'voice' },
      { id: rid(8), name: 'גיימינג', type: 'voice' },
    ],
  };
  db.servers[s.id] = s; save();
  return s;
}
if (!db.servers.lobby) makeServer('הלובי', null, true);

function newSession(u) { const t = rid(24); db.sessions[t] = u.id; save(); return t; }
const userFromToken = (t) => db.users[db.sessions[t]];

// ---------- HTTP ----------
const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => { res.set('X-Content-Type-Options', 'nosniff'); next(); });
// קבצי האתר: בתיקייה public, או ליד server.js (אם הועלו בלי תיקיות)
const PUB = fs.existsSync(path.join(__dirname, 'public', 'index.html')) ? path.join(__dirname, 'public') : __dirname;
const sendPub = (f) => (req, res) => res.sendFile(path.join(PUB, f));
app.get(['/', '/index.html'], sendPub('index.html'));
app.get('/style.css', sendPub('style.css'));
app.get('/app.js', sendPub('app.js'));

const tries = new Map();
function tooMany(key, max, ms) {
  const now = Date.now();
  const arr = (tries.get(key) || []).filter(t => now - t < ms);
  arr.push(now); tries.set(key, arr);
  return arr.length > max;
}

app.post('/api/register', express.json({ limit: '10kb' }), (req, res) => {
  if (tooMany('auth' + req.ip, 20, 60000)) return res.status(429).json({ error: 'יותר מדי ניסיונות, חכו דקה' });
  const username = String(req.body.username || '').trim();
  const password = String(req.body.password || '');
  if (!/^[A-Za-z0-9_\u0590-\u05FF.-]{3,20}$/.test(username))
    return res.status(400).json({ error: 'שם משתמש: 3–20 תווים (אותיות, מספרים, _ . -)' });
  if (password.length < 6) return res.status(400).json({ error: 'סיסמה חייבת להיות לפחות 6 תווים' });
  if (byName(username)) return res.status(409).json({ error: 'שם המשתמש הזה כבר תפוס' });
  const salt = rid(16);
  const u = { id: rid(8), username, salt, hash: hashPw(password, salt), color: COLORS[Math.floor(Math.random() * COLORS.length)],
    avatar: null, about: '', friends: [], incoming: [], outgoing: [], created: Date.now() };
  db.users[u.id] = u;
  db.servers.lobby.members.push(u.id);
  res.json({ token: newSession(u), user: pub(u) });
});

app.post('/api/login', express.json({ limit: '10kb' }), (req, res) => {
  if (tooMany('auth' + req.ip, 20, 60000)) return res.status(429).json({ error: 'יותר מדי ניסיונות, חכו דקה' });
  const u = byName(req.body.username || '');
  if (!u || !checkPw(String(req.body.password || ''), u)) return res.status(401).json({ error: 'שם משתמש או סיסמה שגויים' });
  res.json({ token: newSession(u), user: pub(u) });
});

// העלאת קבצים: גוף הבקשה הוא הקובץ עצמו
app.post('/api/upload', express.raw({ type: () => true, limit: MAX_UPLOAD }), (req, res) => {
  const u = userFromToken(req.get('x-token'));
  if (!u) return res.status(401).json({ error: 'לא מחובר' });
  if (tooMany('up' + u.id, 40, 10 * 60000)) return res.status(429).json({ error: 'יותר מדי העלאות, חכו קצת' });
  if (!Buffer.isBuffer(req.body) || !req.body.length) return res.status(400).json({ error: 'קובץ ריק' });
  let name = 'file';
  try { name = decodeURIComponent(req.get('x-filename') || 'file'); } catch {}
  name = name.replace(/[\\/\u0000-\u001f]/g, '_').slice(0, 120) || 'file';
  const mime = String(req.get('content-type') || 'application/octet-stream').split(';')[0].trim().toLowerCase().slice(0, 100);
  const f = { id: rid(16), name, mime, size: req.body.length, owner: u.id, ts: Date.now() };
  fs.writeFileSync(path.join(UPLOAD_DIR, f.id), req.body);
  db.files[f.id] = f; save();
  res.json({ id: f.id, name: f.name, mime: f.mime, size: f.size });
});
app.use('/api/upload', (err, req, res, next) => res.status(413).json({ error: 'הקובץ גדול מדי (עד 10MB)' }));

const INLINE = new Set(['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'video/mp4', 'video/webm', 'audio/mpeg', 'audio/ogg', 'audio/wav', 'audio/webm']);
app.get('/files/:id', (req, res) => {
  const f = /^[A-Za-z0-9_-]{10,40}$/.test(req.params.id) && db.files[req.params.id];
  if (!f) return res.status(404).end();
  const inline = INLINE.has(f.mime);
  res.set({
    'Content-Type': inline ? f.mime : 'application/octet-stream',
    'Content-Disposition': `${inline ? 'inline' : 'attachment'}; filename*=UTF-8''${encodeURIComponent(f.name)}`,
    'Content-Security-Policy': "default-src 'none'; sandbox",
    'Cache-Control': 'private, max-age=31536000, immutable',
  });
  res.sendFile(path.join(UPLOAD_DIR, f.id));
});

// ---------- זמן אמת ----------
const server = http.createServer(app);
const io = new Server(server, { maxHttpBufferSize: 64 * 1024 });

const online = new Map();      // userId -> מספר חיבורים
const voice = new Map();       // channelId -> Map(socketId -> מצב)
const socketVoice = new Map(); // socketId -> channelId

const serverOfChannel = (cid) => Object.values(db.servers).find(s => s.channels.some(c => c.id === cid));
const isMember = (s, uid) => !!s && s.members.includes(uid);
const shareServer = (a, b) => Object.values(db.servers).some(s => !s.isLobby && s.members.includes(a) && s.members.includes(b));
const dmIdFor = (a, b) => 'dm_' + [a, b].sort().join('_');

function access(cid, uid) {
  if (typeof cid !== 'string') return null;
  if (cid.startsWith('dm_')) { const d = db.dms[cid]; return d && d.members.includes(uid) ? { dm: d, members: d.members } : null; }
  const s = serverOfChannel(cid);
  if (!isMember(s, uid)) return null;
  return { s, ch: s.channels.find(c => c.id === cid), members: s.members };
}

const serverView = (s) => ({
  id: s.id, name: s.name, ownerId: s.ownerId, invite: s.invite, isLobby: !!s.isLobby, channels: s.channels,
  members: s.members.map(m => db.users[m] && ({ ...pub(db.users[m]), online: online.has(m) })).filter(Boolean),
});
const dmView = (d, viewer) => {
  const other = db.users[d.members.find(m => m !== viewer)] || db.users[viewer];
  return { id: d.id, other: { ...pub(other), online: online.has(other.id) }, last: d.last || 0 };
};
const friendsView = (u) => {
  const map = (ids) => ids.map(i => db.users[i] && ({ ...pub(db.users[i]), online: online.has(i) })).filter(Boolean);
  return { friends: map(u.friends), incoming: map(u.incoming), outgoing: map(u.outgoing) };
};
const voiceList = (cid) => {
  const room = voice.get(cid);
  return room ? [...room.entries()].map(([sid, v]) => ({ sid, ...v })) : [];
};
function audience(cid) { // לאן לשדר שינויים בערוץ (מי שרואה את רשימת הערוצים)
  const a = cid.startsWith('dm_') ? null : serverOfChannel(cid);
  if (a) return io.to('srv:' + a.id);
  const d = db.dms[cid];
  return d ? io.to(d.members.map(m => 'user:' + m)) : null;
}
const pushVoice = (cid) => { const t = audience(cid); if (t) t.emit('voice-state', { channelId: cid, list: voiceList(cid) }); };
const pushServer = (s) => io.to('srv:' + s.id).emit('server', serverView(s));
const pushFriends = (uid) => db.users[uid] && io.to('user:' + uid).emit('friends', friendsView(db.users[uid]));
function pushPresence(uid) {
  for (const s of Object.values(db.servers)) if (isMember(s, uid)) pushServer(s);
  const u = db.users[uid];
  if (u) u.friends.forEach(pushFriends);
  for (const d of Object.values(db.dms)) if (d.members.includes(uid)) {
    const other = d.members.find(m => m !== uid);
    if (other) io.to('user:' + other).emit('dm', dmView(d, other));
  }
}

io.use((socket, next) => {
  const u = userFromToken(socket.handshake.auth && socket.handshake.auth.token);
  if (!u) return next(new Error('auth'));
  socket.data.uid = u.id;
  next();
});

io.on('connection', (socket) => {
  const uid = socket.data.uid;
  const me = db.users[uid];
  online.set(uid, (online.get(uid) || 0) + 1);
  socket.join('user:' + uid);

  const myServers = Object.values(db.servers).filter(s => isMember(s, uid));
  myServers.forEach(s => socket.join('srv:' + s.id));
  const myDms = Object.values(db.dms).filter(d => d.members.includes(uid));
  const voiceAll = {};
  for (const cid of [...myServers.flatMap(s => s.channels.map(c => c.id)), ...myDms.map(d => d.id)]) {
    const l = voiceList(cid); if (l.length) voiceAll[cid] = l;
  }
  socket.emit('init', {
    me: pub(me), servers: myServers.map(serverView),
    dms: myDms.map(d => dmView(d, uid)), friends: friendsView(me), voice: voiceAll,
  });
  pushPresence(uid);

  let bucket = [];
  const limited = (max = 8) => {
    const now = Date.now(); bucket = bucket.filter(t => now - t < 5000); bucket.push(now);
    return bucket.length > max;
  };
  const toast = (msg) => socket.emit('toast', msg);
  const fn = (cb) => typeof cb === 'function' ? cb : () => {};

  // ----- הודעות -----
  socket.on('open-channel', (cid, cb) => {
    if (!access(cid, uid)) return fn(cb)([]);
    for (const r of socket.rooms) if (r.startsWith('ch:')) socket.leave(r);
    socket.join('ch:' + cid);
    fn(cb)((db.messages[cid] || []).slice(-HISTORY));
  });

  socket.on('message', ({ channelId, text, attachments, replyTo } = {}) => {
    const a = access(channelId, uid);
    if (!a || (a.ch && a.ch.type !== 'text')) return;
    text = String(text || '').trim().slice(0, 2000);
    const atts = (Array.isArray(attachments) ? attachments : []).slice(0, 10)
      .map(i => db.files[i]).filter(f => f && f.owner === uid).map(({ id, name, mime, size }) => ({ id, name, mime, size }));
    if (!text && !atts.length) return;
    if (limited()) return toast('לאט לאט 🙂 שולחים יותר מדי מהר');
    const list = (db.messages[channelId] ||= []);
    const r = replyTo && list.find(m => m.id === replyTo);
    const mentions = [...new Set([...text.matchAll(/@([A-Za-z0-9_\u0590-\u05FF.-]{3,20})/g)]
      .map(x => byName(x[1])).filter(u => u && a.members.includes(u.id)).map(u => u.id))];
    const m = { id: rid(8), channelId, authorId: uid, text, ts: Date.now(), reactions: {}, attachments: atts, mentions,
      reply: r ? { id: r.id, authorId: r.authorId, text: (r.text || (r.attachments && r.attachments.length ? '📎 קובץ מצורף' : '')).slice(0, 120) } : null };
    if (r && r.authorId !== uid && !mentions.includes(r.authorId)) m.mentions.push(r.authorId);
    list.push(m);
    if (list.length > KEEP_PER_CHANNEL) list.splice(0, list.length - KEEP_PER_CHANNEL);
    io.to('ch:' + channelId).emit('message', { ...m, author: pub(me) });
    if (a.dm) {
      a.dm.last = m.ts;
      for (const mem of a.dm.members) io.to('user:' + mem).emit('dm', dmView(a.dm, mem));
      io.to(a.dm.members.map(x => 'user:' + x)).emit('activity', { channelId, authorId: uid, dm: true, preview: text.slice(0, 80) || '📎 קובץ', author: pub(me) });
    } else {
      io.to('srv:' + a.s.id).emit('activity', { channelId, serverId: a.s.id, authorId: uid, mentions: m.mentions, preview: text.slice(0, 80), author: pub(me) });
    }
    save();
  });

  const findMsg = (cid, mid) => (db.messages[cid] || []).find(m => m.id === mid);
  socket.on('edit', ({ channelId, id, text } = {}) => {
    const m = findMsg(channelId, id);
    text = String(text || '').trim().slice(0, 2000);
    if (!m || m.authorId !== uid || !access(channelId, uid) || (!text && !(m.attachments || []).length)) return;
    m.text = text; m.edited = true; save();
    io.to('ch:' + channelId).emit('update', m);
  });
  socket.on('delete', ({ channelId, id } = {}) => {
    const a = access(channelId, uid); if (!a) return;
    const list = db.messages[channelId] || [];
    const i = list.findIndex(m => m.id === id);
    if (i < 0 || (list[i].authorId !== uid && !(a.s && a.s.ownerId === uid))) return;
    list.splice(i, 1); save();
    io.to('ch:' + channelId).emit('remove', { id });
  });
  socket.on('react', ({ channelId, id, emoji } = {}) => {
    const m = findMsg(channelId, id);
    if (!m || !access(channelId, uid) || typeof emoji !== 'string' || emoji.length > 8 || !/\p{Extended_Pictographic}/u.test(emoji)) return;
    const arr = (m.reactions[emoji] ||= []);
    const i = arr.indexOf(uid);
    i >= 0 ? arr.splice(i, 1) : (Object.keys(m.reactions).length <= 20 && arr.push(uid));
    if (!arr.length) delete m.reactions[emoji];
    save(); io.to('ch:' + channelId).emit('update', m);
  });
  socket.on('typing', (cid) => { if (access(cid, uid)) socket.to('ch:' + cid).emit('typing', { channelId: cid, user: pub(me) }); });

  // ----- שרתים -----
  socket.on('create-server', (name, cb) => {
    name = String(name || '').trim().slice(0, 40);
    if (!name) return;
    if (Object.values(db.servers).filter(s => s.ownerId === uid).length >= 20) return toast('אפשר ליצור עד 20 שרתים');
    const s = makeServer(name, uid);
    io.in('user:' + uid).socketsJoin('srv:' + s.id);
    fn(cb)(serverView(s));
  });
  socket.on('join-server', (code, cb) => {
    code = String(code || '').trim().replace(/.*[#/]/, '');
    const s = Object.values(db.servers).find(x => x.invite === code);
    if (!s) return fn(cb)({ error: 'קוד ההזמנה לא נמצא' });
    if (!isMember(s, uid)) { s.members.push(uid); save(); }
    io.in('user:' + uid).socketsJoin('srv:' + s.id);
    pushServer(s);
    const v = {}; s.channels.forEach(c => { const l = voiceList(c.id); if (l.length) v[c.id] = l; });
    fn(cb)({ server: serverView(s), voice: v });
  });
  socket.on('leave-server', (sid) => {
    const s = db.servers[sid];
    if (!isMember(s, uid) || s.isLobby || s.ownerId === uid) return;
    s.members = s.members.filter(m => m !== uid); save();
    io.in('user:' + uid).socketsLeave('srv:' + s.id);
    io.to('user:' + uid).emit('server-removed', sid);
    pushServer(s);
  });
  socket.on('delete-server', (sid) => {
    const s = db.servers[sid];
    if (!s || s.ownerId !== uid) return;
    s.channels.forEach(c => delete db.messages[c.id]);
    delete db.servers[sid]; save();
    io.to('srv:' + sid).emit('server-removed', sid);
    io.in('srv:' + sid).socketsLeave('srv:' + sid);
  });
  socket.on('rename-server', ({ serverId, name } = {}) => {
    const s = db.servers[serverId]; name = String(name || '').trim().slice(0, 40);
    if (!s || s.ownerId !== uid || !name) return;
    s.name = name; save(); pushServer(s);
  });
  socket.on('create-channel', ({ serverId, name, type } = {}) => {
    const s = db.servers[serverId];
    name = String(name || '').trim().replace(/\s+/g, '-').slice(0, 30);
    if (!s || !name) return;
    if (s.ownerId !== uid) return toast('רק בעל השרת יכול ליצור ערוצים');
    if (s.channels.length >= 50) return toast('יותר מדי ערוצים');
    s.channels.push({ id: rid(8), name, type: type === 'voice' ? 'voice' : 'text' });
    save(); pushServer(s);
  });
  socket.on('delete-channel', ({ serverId, channelId } = {}) => {
    const s = db.servers[serverId];
    if (!s || s.ownerId !== uid || s.channels.length <= 1) return;
    s.channels = s.channels.filter(c => c.id !== channelId);
    delete db.messages[channelId]; save(); pushServer(s);
  });

  // ----- חברים והודעות פרטיות -----
  const pair = (a, b) => { pushFriends(a); pushFriends(b); };
  socket.on('friend-request', (name, cb) => {
    const o = byName(name || '');
    if (!o) return fn(cb)({ error: 'לא מצאתי משתמש בשם הזה' });
    if (o.id === uid) return fn(cb)({ error: 'אי אפשר להוסיף את עצמך 😅' });
    if (me.friends.includes(o.id)) return fn(cb)({ error: 'אתם כבר חברים' });
    if (me.incoming.includes(o.id)) return acceptFriend(o.id, cb);
    if (!me.outgoing.includes(o.id)) { me.outgoing.push(o.id); o.incoming.push(uid); save(); }
    pair(uid, o.id);
    io.to('user:' + o.id).emit('friend-ping', pub(me));
    fn(cb)({ ok: `בקשת חברות נשלחה ל-${o.username}` });
  });
  function acceptFriend(oid, cb) {
    const o = db.users[oid];
    if (!o || !me.incoming.includes(oid)) return fn(cb)({ error: 'אין בקשה כזו' });
    me.incoming = me.incoming.filter(x => x !== oid); o.outgoing = o.outgoing.filter(x => x !== uid);
    if (!me.friends.includes(oid)) me.friends.push(oid);
    if (!o.friends.includes(uid)) o.friends.push(uid);
    save(); pair(uid, oid);
    fn(cb)({ ok: `את/ה ו-${o.username} חברים עכשיו 🎉` });
  }
  socket.on('friend-accept', acceptFriend);
  socket.on('friend-remove', (oid) => {
    const o = db.users[oid]; if (!o) return;
    me.friends = me.friends.filter(x => x !== oid); me.incoming = me.incoming.filter(x => x !== oid); me.outgoing = me.outgoing.filter(x => x !== oid);
    o.friends = o.friends.filter(x => x !== uid); o.incoming = o.incoming.filter(x => x !== uid); o.outgoing = o.outgoing.filter(x => x !== uid);
    save(); pair(uid, oid);
  });
  socket.on('open-dm', (oid, cb) => {
    const o = db.users[oid];
    if (!o || oid === uid) return fn(cb)({ error: 'משתמש לא נמצא' });
    const id = dmIdFor(uid, oid);
    if (!db.dms[id]) {
      if (!me.friends.includes(oid) && !shareServer(uid, oid)) return fn(cb)({ error: 'אפשר לשלוח הודעה פרטית רק לחברים או לאנשים מאותו שרת' });
      db.dms[id] = { id, members: [uid, oid], last: Date.now() }; save();
    }
    fn(cb)({ dm: dmView(db.dms[id], uid) });
  });

  // ----- פרופיל -----
  socket.on('profile', ({ color, about, avatar } = {}, cb) => {
    if (typeof color === 'string' && /^#[0-9a-fA-F]{6}$/.test(color)) me.color = color;
    if (typeof about === 'string') me.about = about.trim().slice(0, 140);
    if (avatar === null) me.avatar = null;
    else if (typeof avatar === 'string') {
      const f = db.files[avatar];
      if (f && f.owner === uid && /^image\/(png|jpeg|gif|webp)$/.test(f.mime)) me.avatar = f.id;
    }
    save();
    io.emit('user', pub(me));
    fn(cb)(pub(me));
  });
  socket.on('password', ({ oldPw, newPw } = {}, cb) => {
    if (!checkPw(String(oldPw || ''), me)) return fn(cb)({ error: 'הסיסמה הנוכחית שגויה' });
    if (String(newPw || '').length < 6) return fn(cb)({ error: 'סיסמה חדשה: לפחות 6 תווים' });
    me.salt = rid(16); me.hash = hashPw(String(newPw), me.salt);
    save(); fn(cb)({ ok: 'הסיסמה עודכנה ✓' });
  });

  // ----- קול / וידאו / שיתוף מסך (WebRTC – השרת רק מעביר אותות) -----
  function leaveVoice() {
    const cid = socketVoice.get(socket.id);
    if (!cid) return;
    socketVoice.delete(socket.id);
    const room = voice.get(cid);
    if (room) {
      room.delete(socket.id);
      for (const sid of room.keys()) io.to(sid).emit('voice-peer-left', socket.id);
      if (!room.size) voice.delete(cid);
    }
    pushVoice(cid);
  }
  socket.on('voice-join', (cid, cb) => {
    const a = access(cid, uid);
    if (!a || (a.ch && a.ch.type !== 'voice')) return fn(cb)({ error: 'אין גישה לשיחה הזו' });
    leaveVoice();
    const room = voice.get(cid) || new Map();
    if (room.size >= MAX_IN_CALL) return fn(cb)({ error: `השיחה מלאה (עד ${MAX_IN_CALL} משתתפים)` });
    const peers = [...room.keys()];
    room.set(socket.id, { userId: uid, muted: false, deaf: false, cam: false, screen: false, camId: '', screenId: '' });
    voice.set(cid, room); socketVoice.set(socket.id, cid);
    fn(cb)({ peers });
    pushVoice(cid);
    if (a.dm && room.size === 1) {
      const other = a.dm.members.find(m => m !== uid);
      io.to('user:' + other).emit('ring', { channelId: cid, from: pub(me) });
    }
  });
  socket.on('voice-leave', leaveVoice);
  socket.on('ring-decline', (cid) => {
    const room = voice.get(cid);
    if (!room || !access(cid, uid)) return;
    for (const sid of room.keys()) io.to(sid).emit('toast', `${me.username} לא יכול/ה לענות כרגע 📵`);
  });
  socket.on('voice-signal', ({ to, data } = {}) => {
    const cid = socketVoice.get(socket.id);
    if (!cid || socketVoice.get(to) !== cid) return; // רק בין אנשים באותה שיחה
    io.to(to).emit('voice-signal', { from: socket.id, data });
  });
  socket.on('voice-status', (st = {}) => {
    const cid = socketVoice.get(socket.id);
    const v = cid && voice.get(cid) && voice.get(cid).get(socket.id);
    if (!v) return;
    for (const k of ['muted', 'deaf', 'cam', 'screen']) if (k in st) v[k] = !!st[k];
    for (const k of ['camId', 'screenId']) if (typeof st[k] === 'string') v[k] = st[k].slice(0, 80);
    pushVoice(cid);
  });
  socket.on('voice-speaking', (on) => {
    const cid = socketVoice.get(socket.id);
    const t = cid && audience(cid);
    if (t) t.emit('voice-speaking', { sid: socket.id, on: !!on });
  });

  socket.on('disconnect', () => {
    leaveVoice();
    const n = (online.get(uid) || 1) - 1;
    n ? online.set(uid, n) : online.delete(uid);
    if (!n) pushPresence(uid);
  });
});

server.listen(PORT, () => console.log(`ChatCord רץ על http://localhost:${PORT}`));
