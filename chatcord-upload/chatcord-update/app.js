'use strict';
// ============ אייקונים ועזרים ============
const P = {
  logo:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" stroke-width="3"/>',
  hash:'<line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="10" y1="3" x2="8" y2="21"/><line x1="16" y1="3" x2="14" y2="21"/>',
  volume:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
  mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
  micOff:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="2" x2="22" y2="22"/>',
  head:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  headOff:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/><line x1="2" y1="2" x2="22" y2="22"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  hangup:'<g transform="rotate(135 12 12)"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></g>',
  video:'<path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  videoOff:'<path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/><line x1="2" y1="2" x2="22" y2="22"/>',
  screen:'<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="m9 10 3-3 3 3"/><line x1="12" y1="7" x2="12" y2="13"/>',
  plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  plusCircle:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  userPlus:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>',
  reply:'<polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',
  edit:'<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
  smilePlus:'<path d="M22 11v1a10 10 0 1 1-9-10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/><path d="M16 5h6"/><path d="M19 2v6"/>',
  x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  chevron:'<polyline points="6 9 12 15 18 9"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
  message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  file:'<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
  menu:'<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
  signal:'<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 4v16"/>',
  crown:'<path d="M2 18h20l-2-11-5 4-3-6-3 6-5-4z"/>',
  invite:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8"/>',
  more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  door:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
};
const I = (n) => `<svg class="i" viewBox="0 0 24 24">${P[n] || ''}</svg>`;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function ib(cls, icon, title, onclick) { const b = el('button', cls); b.innerHTML = I(icon); if (title) b.title = title; if (onclick) b.onclick = onclick; return b; }
function fillIcons(root = document) { $$('[data-i]', root).forEach(e => { e.innerHTML = I(e.dataset.i); }); }
fillIcons();
let toastT;
function toast(t) { const x = $('#toast'); x.textContent = t; x.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => x.classList.remove('show'), 2800); }
const fmtSize = (b) => b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(0) + ' KB' : (b / 1048576).toFixed(1) + ' MB';
const fmtTime = (ts) => new Date(ts).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
function fmtDay(ts) {
  const d = new Date(ts), t = new Date(), y = new Date(); y.setDate(t.getDate() - 1);
  if (d.toDateString() === t.toDateString()) return 'היום ב-' + fmtTime(ts);
  if (d.toDateString() === y.toDateString()) return 'אתמול ב-' + fmtTime(ts);
  return d.toLocaleDateString('he-IL') + ' ' + fmtTime(ts);
}
const dayLabel = (ts) => new Date(ts).toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const isImg = (m) => /^image\/(png|jpeg|gif|webp)$/.test(m);

// ============ כניסה ============
let mode = 'login';
function setMode(m) {
  mode = m; $('#tLogin').classList.toggle('on', m === 'login'); $('#tReg').classList.toggle('on', m === 'reg');
  $('#pass2wrap').classList.toggle('hidden', m === 'login'); $('#aBtn').textContent = m === 'login' ? 'כניסה' : 'יצירת חשבון';
  $('#aPass').autocomplete = m === 'login' ? 'current-password' : 'new-password'; $('#aErr').textContent = '';
}
$('#tLogin').onclick = () => setMode('login'); $('#tReg').onclick = () => setMode('reg');
$('#authForm').onsubmit = async (e) => {
  e.preventDefault();
  const username = $('#aUser').value.trim(), password = $('#aPass').value;
  if (mode === 'reg' && password !== $('#aPass2').value) return $('#aErr').textContent = 'הסיסמאות לא תואמות';
  if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
  $('#aBtn').disabled = true;
  try {
    const r = await fetch(mode === 'login' ? '/api/login' : '/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error || 'שגיאה');
    localStorage.setItem('cc_token', j.token); start(j.token);
  } catch (err) { $('#aErr').textContent = err.message; }
  $('#aBtn').disabled = false;
};
function logout() { leaveVoice(true); localStorage.removeItem('cc_token'); location.reload(); }

// ============ מצב ============
let token, socket, me;
const servers = new Map(), dms = new Map(), users = new Map();
let friends = { friends: [], incoming: [], outgoing: [] }, voiceState = {};
const cur = { server: '@home', channel: null };
let msgs = [], seen = new Set(), stick = true, friendTab = 'online';
const unreadCh = new Set(), unreadSrv = new Set(), mentionCnt = new Map(), dmUnread = new Map();
const lastCh = JSON.parse(localStorage.getItem('cc_last') || '{}');

const userById = (id) => users.get(id) || { id, username: 'משתמש', color: '#555' };
const isOnline = (id) => { for (const s of servers.values()) { const m = s.members.find(x => x.id === id); if (m) return m.online; } const f = friends.friends.find(x => x.id === id); if (f) return f.online; for (const d of dms.values()) if (d.other.id === id) return d.other.online; return false; };
function avatar(u, extra = '', dot) {
  u = u || {};
  const a = el('div', 'av ' + extra);
  a.style.backgroundColor = u.color || '#555';
  if (u.avatar) a.style.backgroundImage = `url("/files/${encodeURIComponent(u.avatar)}")`;
  else a.textContent = (u.username || '?')[0].toUpperCase();
  if (dot !== undefined) a.append(el('span', 'dot' + (dot ? ' on' : '')));
  return a;
}
const putUser = (u) => { if (u && u.id) users.set(u.id, { ...(users.get(u.id) || {}), ...u }); };

function start(t) {
  token = t;
  socket = io({ auth: { token } });
  socket.on('connect_error', (e) => { if (e.message === 'auth') { localStorage.removeItem('cc_token'); location.reload(); } });
  socket.on('init', (d) => {
    me = d.me; putUser(me);
    servers.clear(); d.servers.forEach(addServer);
    dms.clear(); d.dms.forEach(addDm);
    setFriends(d.friends); voiceState = d.voice || {};
    $('#auth').classList.add('hidden'); $('#app').classList.remove('hidden');
    renderMe();
    if (!servers.has(cur.server) && cur.server !== '@home') cur.server = '@home';
    if (!socket._booted) {
      socket._booted = true;
      const s = localStorage.getItem('cc_srv');
      if (s && servers.has(s)) selectServer(s); else goHome();
    } else go(cur.server, cur.channel);
    if (vc.channel) { const c = vc.channel; const cam = !!vc.camTrack; leaveVoice(true); joinVoice(c, cam); }
  });
  socket.on('server', (s) => { addServer(s); if (cur.server === s.id) { if (cur.channel && !s.channels.some(c => c.id === cur.channel)) selectServer(s.id); else { renderSide(); renderMembers(); renderHead(); } } renderRail(); });
  socket.on('server-removed', (sid) => { servers.delete(sid); if (vc.channel && !findChannel(vc.channel)) leaveVoice(); if (cur.server === sid) goHome(); else renderRail(); });
  socket.on('dm', (d) => { addDm(d); if (cur.server === '@home') { renderSide(); if (cur.channel === d.id) renderHead(); } });
  socket.on('friends', (f) => { setFriends(f); if (cur.server === '@home') { renderSide(); if (!cur.channel) { renderHead(); if (friendTab !== 'add') renderFriends(); } } renderRail(); });
  socket.on('friend-ping', (u) => { putUser(u); notify(`${u.username} רוצה להיות חבר/ה שלך`, 'בקשת חברות חדשה', u); });
  socket.on('user', (u) => { putUser(u); if (u.id === me.id) { me = { ...me, ...u }; renderMe(); } for (const s of servers.values()) s.members.forEach((m, i) => { if (m.id === u.id) s.members[i] = { ...m, ...u }; }); for (const d of dms.values()) if (d.other.id === u.id) d.other = { ...d.other, ...u }; refreshAll(); });
  socket.on('voice-state', ({ channelId, list }) => {
    if (list.length) voiceState[channelId] = list; else delete voiceState[channelId];
    list.forEach(p => { if (!users.has(p.userId)) users.set(p.userId, { id: p.userId, username: '…', color: '#555' }); });
    if (ringing && ringing.channelId === channelId && !list.length) stopRing();
    renderSide(); renderStage(); if (cur.server === '@home' && !cur.channel) renderFriends(); syncCallBar();
  });
  socket.on('voice-speaking', ({ sid, on }) => { on ? speaking.add(sid) : speaking.delete(sid); $$(`[data-sid="${CSS.escape(sid)}"]`).forEach(e => e.classList.toggle('speaking', on)); });
  socket.on('message', onMessage);
  socket.on('update', (m) => { const i = msgs.findIndex(x => x.id === m.id); if (i >= 0) { msgs[i] = { ...msgs[i], ...m }; renderMsgs(); } });
  socket.on('remove', ({ id }) => { msgs = msgs.filter(x => x.id !== id); renderMsgs(); });
  socket.on('activity', onActivity);
  socket.on('typing', ({ channelId, user }) => { if (channelId === cur.channel) setTyping(user); });
  socket.on('toast', toast);
  socket.on('voice-signal', onSignal);
  socket.on('voice-peer-left', closePeer);
  socket.on('ring', onRing);
  socket.on('disconnect', () => toast('החיבור נותק… מתחבר מחדש'));
}
function addServer(s) { servers.set(s.id, s); s.members.forEach(putUser); }
function addDm(d) { dms.set(d.id, d); putUser(d.other); }
function setFriends(f) { friends = f; [...f.friends, ...f.incoming, ...f.outgoing].forEach(putUser); }
function findChannel(cid) {
  if (cid && cid.startsWith('dm_')) { const d = dms.get(cid); return d ? { dm: d } : null; }
  for (const s of servers.values()) { const c = s.channels.find(c => c.id === cid); if (c) return { s, c }; }
  return null;
}
function channelMembers() {
  if (cur.server === '@home') { const d = dms.get(cur.channel); return d ? [me, d.other] : [me]; }
  const s = servers.get(cur.server); return s ? s.members : [];
}
function refreshAll() { renderMe(); renderRail(); renderSide(); renderHead(); renderMembers(); if (!$('#chat').classList.contains('hidden')) renderMsgs(); renderStage(); if (cur.server === '@home' && !cur.channel) renderFriends(); }

// ============ ניווט ============
function go(server, channel) { server === '@home' ? goHome(channel) : selectServer(server, channel); }
function goHome(dmId) {
  cur.server = '@home'; cur.channel = dmId && dms.has(dmId) ? dmId : null; localStorage.setItem('cc_srv', '@home');
  openView();
}
function selectServer(sid, chId) {
  const s = servers.get(sid); if (!s) return goHome();
  cur.server = sid; localStorage.setItem('cc_srv', sid);
  const has = (id) => id && s.channels.some(c => c.id === id);
  cur.channel = has(chId) ? chId : has(lastCh[sid]) ? lastCh[sid] : (s.channels.find(c => c.type === 'text') || s.channels[0]).id;
  openView();
}
function openChannel(cid) { cur.channel = cid; openView(); }
function openView() {
  document.body.classList.remove('nav');
  closePops();
  const f = cur.channel && findChannel(cur.channel);
  if (cur.server !== '@home' && cur.channel) { lastCh[cur.server] = cur.channel; localStorage.setItem('cc_last', JSON.stringify(lastCh)); }
  if (cur.channel) { unreadCh.delete(cur.channel); dmUnread.delete(cur.channel); }
  if (cur.server !== '@home') { const s = servers.get(cur.server); if (!s.channels.some(c => unreadCh.has(c.id))) unreadSrv.delete(cur.server); mentionCnt.delete(cur.server); }
  updateTitle();
  renderRail(); renderSide(); renderHead(); renderMembers();
  const isText = f && (f.dm || f.c.type === 'text');
  $('#friends').classList.toggle('hidden', !!cur.channel);
  $('#chat').classList.toggle('hidden', !isText);
  $('#members').classList.toggle('hidden', cur.server === '@home');
  if (!cur.channel) renderFriends();
  renderStage();
  if (isText) loadChannel(cur.channel);
}

// ============ רצועת שרתים ============
let tipEl;
function tip(target, text) {
  target.onmouseenter = () => { tipEl = el('div', 'tip', text); document.body.append(tipEl); const r = target.getBoundingClientRect(); tipEl.style.top = (r.top + r.height / 2 - tipEl.offsetHeight / 2) + 'px'; tipEl.style.right = (innerWidth - r.left + 12) + 'px'; };
  target.onmouseleave = () => { tipEl && tipEl.remove(); };
}
function renderRail() {
  const r = $('#rail'); r.replaceChildren();
  const home = el('button', 'srv home' + (cur.server === '@home' ? ' on' : '')); const hi = el('div', 'in'); hi.innerHTML = I('logo'); home.append(hi);
  const dmTotal = [...dmUnread.values()].reduce((a, b) => a + b, 0) + friends.incoming.length;
  if (dmTotal) home.append(el('span', 'badge', dmTotal > 99 ? '99+' : dmTotal));
  home.onclick = () => goHome(); tip(home, 'הודעות פרטיות וחברים'); r.append(home);
  r.append(el('div', 'sep'));
  for (const s of servers.values()) {
    const b = el('button', 'srv' + (s.id === cur.server ? ' on' : '') + (unreadSrv.has(s.id) ? ' unread' : ''));
    const inn = el('div', 'in', s.isLobby ? '' : s.name.trim().split(/\s+/).map(w => [...w][0]).join('').slice(0, 3));
    if (s.isLobby) inn.innerHTML = I('compass');
    b.append(inn);
    const mc = mentionCnt.get(s.id); if (mc) b.append(el('span', 'badge', mc));
    b.onclick = () => selectServer(s.id); tip(b, s.name); r.append(b);
  }
  const add = el('button', 'srv add'); add.innerHTML = `<div class="in">${I('plus')}</div>`; add.onclick = serverModal; tip(add, 'יצירת שרת / הצטרפות'); r.append(add);
}

// ============ סרגל צד ============
function renderSide() {
  const head = $('#sideHead'), box = $('#sideList'); box.replaceChildren(); head.replaceChildren();
  if (cur.server === '@home') {
    head.className = 'static'; head.onclick = null;
    const b = el('button', 'btn gray sm', 'מצא או התחל שיחה'); b.style.width = '100%'; b.style.justifyContent = 'flex-start'; b.style.color = 'var(--tx2)';
    b.onclick = () => { friendTab = 'add'; goHome(); }; head.append(b);
    const fb = el('button', 'ch' + (!cur.channel ? ' on' : '')); fb.innerHTML = I('users'); fb.append(el('span', 'nm', 'חברים'));
    if (friends.incoming.length) fb.append(el('span', 'badge', friends.incoming.length));
    fb.onclick = () => goHome(); box.append(fb);
    const cat = el('div', 'cat'); cat.append(el('span', null, 'הודעות פרטיות')); const pb = ib('', 'plus', 'הודעה חדשה', () => { friendTab = 'all'; goHome(); }); cat.append(pb); box.append(cat);
    const list = [...dms.values()].sort((a, b) => b.last - a.last);
    if (!list.length) { const e = el('div', null, 'עוד אין שיחות. הוסיפו חברים ושלחו הודעה 👋'); e.style.cssText = 'color:var(--tx3);font-size:13px;padding:8px 10px'; box.append(e); }
    for (const d of list) {
      const u = users.get(d.other.id) || d.other;
      const b = el('button', 'ch dm' + (d.id === cur.channel ? ' on' : '') + (dmUnread.get(d.id) ? ' unread' : ''));
      const inCall = (voiceState[d.id] || []).length;
      const info = el('span', 'nm'); info.append(document.createTextNode(u.username)); const sub = el('span', 'sub', inCall ? '📞 בשיחה' : (u.about || (d.other.online ? 'מחובר/ת' : ''))); info.append(sub);
      b.append(avatar(u, '', d.other.online), info);
      const n = dmUnread.get(d.id); if (n) b.append(el('span', 'badge', n));
      b.onclick = () => goHome(d.id); box.append(b);
    }
    return;
  }
  const s = servers.get(cur.server); if (!s) return;
  head.className = ''; head.append(el('span', 't', s.name)); const ch = el('span'); ch.innerHTML = I('chevron'); head.append(ch);
  head.onclick = serverMenu;
  const owner = s.ownerId === me.id;
  for (const type of ['text', 'voice']) {
    const cat = el('div', 'cat'); cat.append(el('span', null, type === 'text' ? 'ערוצי טקסט' : 'ערוצי קול'));
    if (owner) cat.append(ib('', 'plus', 'ערוץ חדש', () => channelModal(type)));
    box.append(cat);
    for (const c of s.channels.filter(c => c.type === type)) {
      const b = el('button', 'ch' + (c.id === cur.channel ? ' on' : '') + (unreadCh.has(c.id) ? ' unread' : ''));
      b.innerHTML = I(type === 'text' ? 'hash' : 'volume'); b.append(el('span', 'nm', c.name));
      if (owner && s.channels.length > 1) { const d = ib('act', 'trash', 'מחיקת ערוץ'); d.onclick = (e) => { e.stopPropagation(); if (confirm(`למחוק את הערוץ "${c.name}"?`)) socket.emit('delete-channel', { serverId: s.id, channelId: c.id }); }; b.append(d); }
      b.onclick = () => { openChannel(c.id); if (type === 'voice' && vc.channel !== c.id) joinVoice(c.id); };
      box.append(b);
      if (type === 'voice') {
        const list = voiceState[c.id] || [];
        if (list.length) {
          const vu = el('div', 'vusers');
          for (const p of list) {
            const u = userById(p.userId); const row = el('div', 'vuser');
            const a = avatar(u, speaking.has(p.sid) ? 'speaking' : ''); a.dataset.sid = p.sid;
            const fl = el('span', 'flags');
            if (p.screen) fl.append(el('span', 'live', 'LIVE'));
            if (p.cam) fl.insertAdjacentHTML('beforeend', I('video'));
            if (p.deaf) fl.insertAdjacentHTML('beforeend', I('headOff')); else if (p.muted) fl.insertAdjacentHTML('beforeend', I('micOff'));
            row.append(a, el('span', null, u.username), fl); vu.append(row);
          }
          box.append(vu);
        }
      }
    }
  }
}
function renderMe() {
  $('#meName').textContent = me.username; $('#meSt').textContent = me.about || 'מחובר/ת';
  const a = avatar(me, '', true); a.id = 'meAv'; $('#meAv').replaceWith(a);
  applyMuteUi();
}
$('#meWho').onclick = (e) => showProfile(me, e.currentTarget);
$('#setBtn').onclick = settingsModal;

// ============ כותרת ============
function renderHead() {
  const h = $('#head'); h.replaceChildren();
  h.append(ib('ibtn', 'menu', 'תפריט', () => document.body.classList.toggle('nav')));
  h.lastChild.id = 'menuBtn';
  if (cur.server === '@home' && !cur.channel) {
    const hi = el('span', 'hi'); hi.innerHTML = I('users'); h.append(hi, el('span', 'ht', 'חברים'));
    const tabs = el('div', 'ftabs'); tabs.style.marginInlineStart = '12px';
    for (const [k, l] of [['online', 'מחוברים'], ['all', 'כולם'], ['pending', 'ממתינים'], ['add', 'הוספת חבר']]) {
      const b = el('button', (k === 'add' ? 'addf' : '') + (friendTab === k ? ' on' : ''), l);
      if (k === 'pending' && friends.incoming.length) b.append(el('span', 'badge', friends.incoming.length));
      b.onclick = () => { friendTab = k; renderHead(); renderFriends(); }; tabs.append(b);
    }
    h.append(tabs); return;
  }
  const f = findChannel(cur.channel); if (!f) return;
  if (f.dm) {
    const u = users.get(f.dm.other.id) || f.dm.other;
    h.append(avatar(u, '', f.dm.other.online), el('span', 'ht', u.username));
    if (u.about) h.append(el('span', 'hsub', u.about));
    h.append(el('span', 'spacer'));
    const inThis = vc.channel === f.dm.id;
    if (!inThis) { h.append(ib('ibtn', 'phone', 'שיחה קולית', () => joinVoice(f.dm.id)), ib('ibtn', 'video', 'שיחת וידאו', () => joinVoice(f.dm.id, true))); }
    $('#head .ht').onclick = (e) => showProfile(u, e.currentTarget); $('#head .ht').style.cursor = 'pointer';
  } else {
    const hi = el('span', 'hi'); hi.innerHTML = I(f.c.type === 'text' ? 'hash' : 'volume'); h.append(hi, el('span', 'ht', f.c.name));
    h.append(el('span', 'hsub', f.s.name)); h.append(el('span', 'spacer'));
    if (!f.s.isLobby) h.append(ib('ibtn', 'invite', 'הזמנת חברים', () => inviteModal(f.s)));
  }
}

// ============ חברים ============
function renderFriends() {
  const box = $('#friends'); box.replaceChildren();
  if (friendTab === 'add') {
    const ab = el('div', 'addbox'); ab.append(el('h3', null, 'הוספת חבר'), el('p', null, 'אפשר להוסיף חברים לפי שם המשתמש שלהם.'));
    const row = el('form', 'addrow'); const inp = el('input'); inp.placeholder = 'הקלידו שם משתמש'; inp.maxLength = 21;
    const b = el('button', 'btn sm', 'שליחת בקשת חברות'); b.type = 'submit'; row.append(inp, b);
    const msg = el('div', 'err');
    row.onsubmit = (e) => { e.preventDefault(); if (!inp.value.trim()) return; socket.emit('friend-request', inp.value, r => { msg.className = r.ok ? 'err ok' : 'err'; msg.textContent = r.ok || r.error; if (r.ok) inp.value = ''; }); };
    ab.append(row, msg); box.append(ab);
    setTimeout(() => inp.focus());
    const ill = el('div', 'empty'); ill.innerHTML = `<div class="ill">${I('userPlus')}</div>`; ill.append(el('div', null, 'החברים שלכם מחכים 🙂 שלחו להם את שם המשתמש שלכם: '), el('b', null, me.username)); box.append(ill);
    return;
  }
  let list, title;
  if (friendTab === 'pending') {
    list = [...friends.incoming.map(u => ({ u, kind: 'in' })), ...friends.outgoing.map(u => ({ u, kind: 'out' }))]; title = `ממתינים — ${list.length}`;
  } else {
    const all = friends.friends.map(u => ({ u, kind: 'f' }));
    list = friendTab === 'online' ? all.filter(x => x.u.online) : all; title = `${friendTab === 'online' ? 'מחוברים' : 'כל החברים'} — ${list.length}`;
  }
  if (!list.length) {
    const e = el('div', 'empty'); e.innerHTML = `<div class="ill">${I(friendTab === 'pending' ? 'userPlus' : 'users')}</div>`;
    e.append(el('div', null, friendTab === 'pending' ? 'אין בקשות חברות ממתינות.' : friendTab === 'online' ? 'אף חבר לא מחובר כרגע.' : 'עוד אין לך חברים. בואו נוסיף!'));
    const b = el('button', 'btn', 'הוספת חבר'); b.style.marginTop = '16px'; b.onclick = () => { friendTab = 'add'; renderHead(); renderFriends(); }; e.append(b);
    box.append(e); return;
  }
  box.append(el('div', 'fhead', title));
  for (const { u: raw, kind } of list) {
    const u = users.get(raw.id) || raw;
    const row = el('div', 'frow'); const info = el('div', 'info');
    info.append(el('div', 'nm', u.username), el('div', 'ab', kind === 'in' ? 'בקשת חברות נכנסת' : kind === 'out' ? 'בקשת חברות יוצאת' : (u.about || (raw.online ? 'מחובר/ת' : 'לא מחובר/ת'))));
    const acts = el('div', 'acts');
    if (kind === 'f') {
      acts.append(ib('cbt', 'message', 'הודעה', (e) => { e.stopPropagation(); openDm(u.id); }), ib('cbt g', 'phone', 'שיחה', (e) => { e.stopPropagation(); openDm(u.id, 'voice'); }), ib('cbt r', 'x', 'הסרת חבר', (e) => { e.stopPropagation(); if (confirm(`להסיר את ${u.username} מהחברים?`)) socket.emit('friend-remove', u.id); }));
      row.onclick = () => openDm(u.id);
    } else if (kind === 'in') {
      acts.append(ib('cbt g', 'check', 'אישור', (e) => { e.stopPropagation(); socket.emit('friend-accept', u.id, r => r && r.ok && toast(r.ok)); }), ib('cbt r', 'x', 'דחייה', (e) => { e.stopPropagation(); socket.emit('friend-remove', u.id); }));
    } else acts.append(ib('cbt r', 'x', 'ביטול', (e) => { e.stopPropagation(); socket.emit('friend-remove', u.id); }));
    row.append(avatar(u, '', raw.online), info, acts); box.append(row);
  }
}
function openDm(uid, call) {
  socket.emit('open-dm', uid, (r) => {
    if (r.error) return toast(r.error);
    addDm(r.dm); goHome(r.dm.id);
    if (call) joinVoice(r.dm.id, call === 'video');
  });
}

// ============ רשימת חברי שרת ============
function renderMembers() {
  const box = $('#members'); box.replaceChildren();
  const s = servers.get(cur.server); if (!s) return;
  const on = s.members.filter(m => m.online), off = s.members.filter(m => !m.online);
  for (const [t, list] of [[`מחוברים — ${on.length}`, on], [`לא מחוברים — ${off.length}`, off]]) {
    if (!list.length) continue;
    box.append(el('div', 'cat', t));
    for (const raw of list) {
      const m = users.get(raw.id) || raw;
      const r = el('div', 'mem' + (raw.online ? '' : ' offline'));
      const info = el('div', 'info'); const nm = el('div', 'nm'); const n = el('span', null, m.username); n.style.color = m.color; nm.append(n);
      if (m.id === s.ownerId) { const c = el('span', 'crown'); c.innerHTML = I('crown'); c.title = 'בעל השרת'; nm.append(c); }
      info.append(nm); if (m.about) info.append(el('div', 'ab', m.about));
      r.append(avatar(m, '', raw.online), info); r.onclick = (e) => showProfile(m, e.currentTarget); box.append(r);
    }
  }
}

// ============ הודעות ============
function loadChannel(cid) {
  msgs = []; seen = new Set(); stick = true; replyTo = null; renderReply(); editing = null;
  typingUsers.clear(); renderTyping(); $('#newMsgs') && $('#newMsgs').remove();
  const f = findChannel(cid);
  $('#input').placeholder = f.dm ? `הודעה ל-@${(users.get(f.dm.other.id) || f.dm.other).username}` : `הודעה ל-#${f.c.name}`;
  renderMsgs();
  socket.emit('open-channel', cid, (list) => {
    if (cur.channel !== cid) return;
    msgs = list; list.forEach(m => seen.add(m.id)); renderMsgs(); scrollBottom();
  });
  if (matchMedia('(pointer:fine)').matches) $('#input').focus();
}
function onMessage(m) {
  putUser(m.author);
  if (m.channelId !== cur.channel) return;
  msgs.push(m); clearTyping(m.authorId);
  const mine = m.authorId === me.id;
  renderMsgs();
  if (stick || mine) scrollBottom();
  else if (!$('#newMsgs')) { const b = el('button', null, 'הודעות חדשות ↓'); b.id = 'newMsgs'; b.onclick = () => { scrollBottom(); b.remove(); }; $('#chat').append(b); }
}
function onActivity(a) {
  putUser(a.author);
  if (a.authorId === me.id) return;
  const viewing = a.channelId === cur.channel && !document.hidden;
  if (a.dm) {
    if (!viewing) { dmUnread.set(a.channelId, (dmUnread.get(a.channelId) || 0) + 1); notify(a.preview, a.author.username, a.author, () => goHome(a.channelId)); }
  } else {
    const mentioned = (a.mentions || []).includes(me.id);
    if (!viewing) {
      unreadCh.add(a.channelId); unreadSrv.add(a.serverId);
      if (mentioned) { mentionCnt.set(a.serverId, (mentionCnt.get(a.serverId) || 0) + 1); notify(a.preview, `${a.author.username} תייג/ה אותך`, a.author, () => selectServer(a.serverId, a.channelId)); }
    }
  }
  updateTitle(); renderRail(); renderSide();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && cur.channel) { dmUnread.delete(cur.channel); unreadCh.delete(cur.channel); updateTitle(); renderRail(); renderSide(); } });
function updateTitle() { const n = [...dmUnread.values()].reduce((a, b) => a + b, 0) + [...mentionCnt.values()].reduce((a, b) => a + b, 0); document.title = (n ? `(${n}) ` : '') + 'ChatCord'; }

const box = $('#msgs');
box.addEventListener('scroll', () => { stick = box.scrollHeight - box.scrollTop - box.clientHeight < 80; if (stick && $('#newMsgs')) $('#newMsgs').remove(); });
const scrollBottom = () => { box.scrollTop = box.scrollHeight; stick = true; };

const TOKEN_RE = /(https?:\/\/[^\s<>"']+)|(@[A-Za-z0-9_\u0590-\u05FF.-]{3,20})|(\*\*[^*\n]+\*\*)|(`[^`\n]+`)/g;
function formatText(node, text) {
  let last = 0, m;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(text))) {
    node.append(text.slice(last, m.index));
    if (m[1]) { const a = el('a', null, m[1]); a.href = m[1]; a.target = '_blank'; a.rel = 'noopener noreferrer'; node.append(a); }
    else if (m[2]) {
      const u = [...users.values()].find(x => x.username && x.username.toLowerCase() === m[2].slice(1).toLowerCase());
      if (u) { const t = el('span', 'mtag' + (u.id === me.id ? ' me' : ''), '@' + u.username); t.onclick = (e) => showProfile(u, e.currentTarget); node.append(t); } else node.append(m[2]);
    }
    else if (m[3]) node.append(el('b', null, m[3].slice(2, -2)));
    else if (m[4]) { const c = el('code', null, m[4].slice(1, -1)); c.style.cssText = 'background:var(--bg0);padding:1px 5px;border-radius:5px;font-size:.9em'; node.append(c); }
    last = m.index + m[0].length;
  }
  node.append(text.slice(last));
}
const onlyEmoji = (t) => t && t.length <= 24 && /^(\p{Extended_Pictographic}|\p{Emoji_Component}|\u200d|\ufe0f|\s)+$/u.test(t) && !/^[\d#*\s]+$/.test(t);

function renderAtts(m, body) {
  if (!m.attachments || !m.attachments.length) return;
  const w = el('div', 'atts');
  for (const a of m.attachments) {
    const url = '/files/' + encodeURIComponent(a.id);
    if (isImg(a.mime)) { const img = el('img', 'att-img'); img.src = url; img.alt = a.name; img.loading = 'lazy'; img.onload = () => stick && scrollBottom(); img.onclick = () => lightbox(url, a.name); w.append(img); }
    else if (/^video\/(mp4|webm)$/.test(a.mime)) { const v = el('video', 'att-vid'); v.src = url; v.controls = true; v.preload = 'metadata'; w.append(v); }
    else if (/^audio\//.test(a.mime)) { const v = el('audio'); v.src = url; v.controls = true; w.append(v); }
    else { const f = el('a', 'att-file'); f.href = url; f.download = a.name; f.innerHTML = `<div class="fi">${I('file')}</div>`; const t = el('div'); t.style.minWidth = 0; t.append(el('div', 'fn', a.name), el('div', 'fs', fmtSize(a.size))); f.append(t); const d = el('span', 'dl'); d.innerHTML = I('download'); f.append(d); w.append(f); }
  }
  body.append(w);
}

let editing = null;
function renderMsgs() {
  const prevTop = box.scrollTop, prevH = box.scrollHeight;
  box.replaceChildren();
  const f = findChannel(cur.channel); if (!f) return;
  const s = f.s;
  const w = el('div', 'welcome');
  if (f.dm) { const u = users.get(f.dm.other.id) || f.dm.other; const a = avatar(u, 'big'); w.append(a, el('h2', null, u.username), el('p', null, `זו תחילת ההיסטוריה של ההודעות הפרטיות שלך עם ${u.username}.`)); }
  else { const big = el('div', 'big'); big.innerHTML = I('hash'); w.append(big, el('h2', null, `ברוכים הבאים ל-#${f.c.name}!`), el('p', null, 'זו ההתחלה של הערוץ. תגידו שלום 👋')); }
  box.append(w);
  let prev = null;
  for (const m of msgs) {
    const u = users.get(m.authorId) || m.author || userById(m.authorId);
    if (!prev || new Date(prev.ts).toDateString() !== new Date(m.ts).toDateString()) { box.append(el('div', 'daysep', dayLabel(m.ts))); prev = null; }
    const first = !prev || prev.authorId !== m.authorId || m.ts - prev.ts > 6 * 60000 || m.reply;
    if (m.reply) {
      const ru = userById(m.reply.authorId); const rp = el('div', 'reply');
      rp.append(avatar(ru), el('b', null, ru.username), el('span', 'rt', (m.reply.text || '…').replace(/\*\*|`/g, '')));
      rp.onclick = () => { const t = box.querySelector(`[data-mid="${CSS.escape(m.reply.id)}"]`); if (t) { t.scrollIntoView({ block: 'center', behavior: 'smooth' }); t.classList.remove('hl'); void t.offsetWidth; t.classList.add('hl'); } };
      box.append(rp);
    }
    const mentioned = (m.mentions || []).includes(me.id);
    const row = el('div', 'msg' + (first ? ' first' : '') + (mentioned ? ' mention' : '') + (seen.has(m.id) ? '' : ' new'));
    if (m.reply) row.style.marginTop = '2px';
    row.dataset.mid = m.id; seen.add(m.id);
    if (first) { const a = avatar(u); a.onclick = (e) => showProfile(u, e.currentTarget); row.append(a); } else row.append(el('div', 'gut', fmtTime(m.ts)));
    const body = el('div', 'body');
    if (first) { const meta = el('div', 'meta'); const a = el('span', 'author', u.username); a.style.color = u.color; a.onclick = (e) => showProfile(u, e.currentTarget); meta.append(a, el('span', 'time', fmtDay(m.ts))); body.append(meta); }
    if (editing === m.id) {
      const ta = el('textarea', 'editbox'); ta.value = m.text; ta.rows = Math.min(8, m.text.split('\n').length + 1);
      ta.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); const t = ta.value.trim(); if (t !== m.text) socket.emit('edit', { channelId: cur.channel, id: m.id, text: t }); editing = null; renderMsgs(); $('#input').focus(); } if (e.key === 'Escape') { editing = null; renderMsgs(); $('#input').focus(); } };
      body.append(ta, el('div', 'edithint', 'Enter לשמירה · Esc לביטול')); setTimeout(() => { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); });
    } else if (m.text) {
      const t = el('div', 'text' + (onlyEmoji(m.text) ? ' jumbo' : '')); formatText(t, m.text);
      if (m.edited) t.append(' ', el('span', 'edited', '(נערך)')); body.append(t);
    }
    renderAtts(m, body);
    const rs = Object.entries(m.reactions || {});
    if (rs.length) {
      const rb = el('div', 'reacts');
      for (const [emo, ids] of rs) { const b = el('button', 'react' + (ids.includes(me.id) ? ' mine' : '')); b.append(emo, el('b', null, ids.length)); b.title = ids.map(i => userById(i).username).join(', '); b.onclick = () => socket.emit('react', { channelId: cur.channel, id: m.id, emoji: emo }); rb.append(b); }
      const add = el('button', 'react'); add.innerHTML = I('smilePlus'); add.firstChild.style.cssText = 'width:15px;height:15px'; add.onclick = (e) => emojiPop(e.currentTarget, (emo) => socket.emit('react', { channelId: cur.channel, id: m.id, emoji: emo })); rb.append(add);
      body.append(rb);
    }
    row.append(body);
    const tools = el('div', 'tools');
    for (const q of ['👍', '😂', '❤️']) { const b = el('button', null, q); b.title = 'תגובה'; b.onclick = () => socket.emit('react', { channelId: cur.channel, id: m.id, emoji: q }); tools.append(b); }
    tools.append(ib('', 'smilePlus', 'עוד תגובות', (e) => emojiPop(e.currentTarget, (emo) => socket.emit('react', { channelId: cur.channel, id: m.id, emoji: emo }))));
    tools.append(ib('', 'reply', 'תשובה', () => { replyTo = m; renderReply(); $('#input').focus(); }));
    if (m.authorId === me.id && m.text) tools.append(ib('', 'edit', 'עריכה', () => { editing = m.id; renderMsgs(); }));
    if (m.authorId === me.id || (s && s.ownerId === me.id)) tools.append(ib('red', 'trash', 'מחיקה', (e) => { if (e.shiftKey || confirm('למחוק את ההודעה?')) socket.emit('delete', { channelId: cur.channel, id: m.id }); }));
    row.append(tools); box.append(row); prev = m;
  }
  if (stick) box.scrollTop = box.scrollHeight; else box.scrollTop = prevTop + (box.scrollHeight - prevH > 0 && prevTop < 50 ? 0 : 0);
}

// ---------- כתיבה ----------
const input = $('#input');
let replyTo = null, pending = [];
function renderReply() {
  const r = $('#replyBar'); r.replaceChildren(); r.classList.toggle('hidden', !replyTo);
  if (!replyTo) return;
  const u = userById(replyTo.authorId);
  r.append('משיב/ה ל-', el('b', null, u.username)); r.append(ib('', 'x', 'ביטול', () => { replyTo = null; renderReply(); }));
}
input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = input.scrollHeight + 'px'; sendTyping(); mentionCheck(); });
input.addEventListener('keydown', (e) => {
  if (mentionState && mentionKey(e)) return;
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(); }
  if (e.key === 'Escape' && replyTo) { replyTo = null; renderReply(); }
  if (e.key === 'ArrowUp' && !input.value) { const mine = [...msgs].reverse().find(m => m.authorId === me.id && m.text); if (mine) { e.preventDefault(); editing = mine.id; renderMsgs(); } }
});
$('#sendForm').onsubmit = (e) => { e.preventDefault(); send(); };
function send() {
  const t = input.value.trim();
  if (pending.some(p => !p.done)) return toast('מחכים שההעלאה תסתיים…');
  const atts = pending.filter(p => p.id).map(p => p.id);
  if (!t && !atts.length) return;
  socket.emit('message', { channelId: cur.channel, text: t, attachments: atts, replyTo: replyTo && replyTo.id });
  input.value = ''; input.style.height = 'auto'; replyTo = null; renderReply();
  pending.forEach(p => p.url && URL.revokeObjectURL(p.url)); pending = []; renderPending(); closeMention();
}
let lastTyping = 0; const typingUsers = new Map();
function sendTyping() { if (input.value && Date.now() - lastTyping > 2500) { lastTyping = Date.now(); socket.emit('typing', cur.channel); } }
function setTyping(u) { clearTimeout((typingUsers.get(u.id) || {}).t); typingUsers.set(u.id, { u, t: setTimeout(() => clearTyping(u.id), 3500) }); renderTyping(); }
function clearTyping(id) { if (typingUsers.has(id)) { clearTimeout(typingUsers.get(id).t); typingUsers.delete(id); renderTyping(); } }
function renderTyping() {
  const n = [...typingUsers.values()].map(x => x.u.username); const t = $('#typing'); t.replaceChildren();
  if (!n.length) return;
  const d = el('span', 'dots'); d.innerHTML = '<i></i><i></i><i></i>';
  const b = el('span'); b.append(el('b', null, n.length < 4 ? n.join(', ') : 'כמה אנשים'), n.length === 1 ? ' מקליד/ה…' : ' מקלידים…');
  t.append(d, b);
}

// ---------- תיוג @ ----------
let mentionState = null;
function mentionCheck() {
  const before = input.value.slice(0, input.selectionStart); const m = before.match(/(?:^|\s)@([^\s@]{0,20})$/);
  if (!m) return closeMention();
  const q = m[1].toLowerCase();
  const list = channelMembers().map(x => users.get(x.id) || x).filter(u => u.username.toLowerCase().startsWith(q)).slice(0, 8);
  if (!list.length) return closeMention();
  mentionState = { list, sel: 0, start: before.length - m[1].length - 1 }; renderMention();
}
function renderMention() {
  closeMention(true); const l = el('div', 'mention-list'); l.id = 'mentionList';
  mentionState.list.forEach((u, i) => { const r = el('div', 'mi' + (i === mentionState.sel ? ' sel' : '')); r.append(avatar(u), el('b', null, u.username)); r.onmousedown = (e) => { e.preventDefault(); pickMention(u); }; l.append(r); });
  $('#composer').append(l);
}
function closeMention(keep) { const l = $('#mentionList'); if (l) l.remove(); if (!keep) mentionState = null; }
function pickMention(u) { const s = mentionState.start; input.setRangeText('@' + u.username + ' ', s, input.selectionStart, 'end'); closeMention(); input.focus(); }
function mentionKey(e) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mentionState.sel = (mentionState.sel + (e.key === 'ArrowDown' ? 1 : -1) + mentionState.list.length) % mentionState.list.length; renderMention(); return true; }
  if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); pickMention(mentionState.list[mentionState.sel]); return true; }
  if (e.key === 'Escape') { closeMention(); return true; }
  return false;
}

// ---------- העלאת קבצים ----------
$('#attachBtn').onclick = () => $('#fileInput').click();
$('#fileInput').onchange = (e) => { [...e.target.files].forEach(addFile); e.target.value = ''; };
input.addEventListener('paste', (e) => { const fs = [...(e.clipboardData && e.clipboardData.files || [])]; if (fs.length) { e.preventDefault(); fs.forEach(addFile); } });
let dragN = 0;
const chat = $('#chat');
chat.addEventListener('dragenter', (e) => { if (![...e.dataTransfer.types].includes('Files')) return; e.preventDefault(); if (dragN++ === 0) { const z = el('div'); z.id = 'dropZone'; const d = el('div'); d.innerHTML = I('image'); d.append('שחררו כדי להעלות'); z.append(d); chat.append(z); } });
chat.addEventListener('dragover', (e) => e.preventDefault());
chat.addEventListener('dragleave', () => { if (--dragN <= 0) { dragN = 0; $('#dropZone') && $('#dropZone').remove(); } });
chat.addEventListener('drop', (e) => { e.preventDefault(); dragN = 0; $('#dropZone') && $('#dropZone').remove(); [...e.dataTransfer.files].forEach(addFile); });
function uploadFile(file, onProgress) {
  return new Promise((res, rej) => {
    const x = new XMLHttpRequest(); x.open('POST', '/api/upload');
    x.setRequestHeader('x-token', token); x.setRequestHeader('x-filename', encodeURIComponent(file.name || 'file'));
    x.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
    x.upload.onprogress = (e) => e.lengthComputable && onProgress && onProgress(e.loaded / e.total);
    x.onload = () => { let j = {}; try { j = JSON.parse(x.responseText); } catch {} x.status === 200 ? res(j) : rej(new Error(j.error || 'ההעלאה נכשלה')); };
    x.onerror = () => rej(new Error('ההעלאה נכשלה')); x.send(file);
  });
}
function addFile(file) {
  if (file.size > 10 * 1024 * 1024) return toast(`"${file.name}" גדול מדי (עד 10MB)`);
  if (pending.length >= 10) return toast('אפשר עד 10 קבצים בהודעה');
  const p = { file, name: file.name, progress: 0, done: false, url: isImg(file.type) ? URL.createObjectURL(file) : null };
  pending.push(p); renderPending();
  uploadFile(file, (v) => { p.progress = v; const e = p.el && p.el.querySelector('.prog'); if (e) e.textContent = Math.round(v * 100) + '%'; })
    .then((r) => { p.id = r.id; p.done = true; renderPending(); })
    .catch((err) => { toast(err.message); pending = pending.filter(x => x !== p); renderPending(); });
}
function renderPending() {
  const box = $('#pending'); box.replaceChildren(); box.classList.toggle('hidden', !pending.length);
  for (const p of pending) {
    const c = el('div', 'pfile'); const th = el('div', 'thumb');
    if (p.url) th.style.backgroundImage = `url("${p.url}")`; else th.innerHTML = I('file');
    c.append(th, el('div', 'pn', p.name));
    if (!p.done) c.append(el('div', 'prog', Math.round(p.progress * 100) + '%'));
    c.append(ib('x', 'x', 'הסרה', () => { pending = pending.filter(x => x !== p); renderPending(); }));
    p.el = c; box.append(c);
  }
}

// ---------- אימוג'י ----------
const EMOJIS = '😀 😂 🤣 😊 😍 🥰 😘 😎 🤩 🥳 😇 🙂 😉 😜 🤪 🤔 🤨 😐 🙄 😏 😴 🥱 😮 😱 😭 😢 🥺 😡 🤯 😳 🤗 🤫 🤭 💀 👻 🤖 👽 💩 👍 👎 👏 🙌 🙏 💪 👀 🫡 ✌️ 🤝 ❤️ 🧡 💛 💚 💙 💜 🖤 💔 💯 🔥 ✨ ⭐ 🎉 🎊 🎮 🏆 ⚽ 🍕 🍔 🍟 🍿 ☕ 🎵 📸 💻 📱 🚀 🌈 ☀️ 🌙 ⚡ 💎 🐶 🐱 🦄'.split(' ');
function emojiPop(anchor, onPick) {
  closePops(); const p = el('div', 'pop'); p.style.width = '296px';
  for (const emo of EMOJIS) { const b = el('button', null, emo); b.onclick = (e) => { e.stopPropagation(); onPick(emo); closePops(); }; p.append(b); }
  document.body.append(p);
  const r = anchor.getBoundingClientRect(); const h = Math.min(260, p.offsetHeight); p.style.maxHeight = '260px'; p.style.overflowY = 'auto';
  p.style.top = (r.top - h - 8 > 8 ? r.top - h - 8 : r.bottom + 8) + 'px';
  p.style.left = Math.max(8, Math.min(innerWidth - 310, r.left - 140)) + 'px';
  setTimeout(() => document.addEventListener('click', closePopsOutside));
}
$('#emojiBtn').onclick = (e) => { e.stopPropagation(); emojiPop(e.currentTarget, (emo) => { input.setRangeText(emo, input.selectionStart, input.selectionEnd, 'end'); input.focus(); }); };
function closePopsOutside(e) { if (e && e.target.closest && e.target.closest('.pop,.menu,.profile')) return; closePops(); }
function closePops() { $$('.pop,.menu,.profile').forEach(x => x.remove()); document.removeEventListener('click', closePopsOutside); }

// ============ חלונות ============
function modal(build) {
  closePops();
  const bg = el('div', 'modalBg'); const m = el('div', 'modal'); bg.append(m);
  const cleanups = [];
  const close = () => { cleanups.splice(0).forEach(f => { try { f(); } catch {} }); bg.remove(); };
  close.onClose = (f) => cleanups.push(f);
  bg.onmousedown = (e) => { if (e.target === bg) close(); };
  build(m, close); document.body.append(bg);
  const f = m.querySelector('input:not([type=radio]):not([type=file]):not([readonly])'); if (f) f.focus();
  return close;
}
function lightbox(url, name) {
  const lb = el('div'); lb.id = 'lightbox'; const img = el('img'); img.src = url; const a = el('a', null, 'פתיחה בחלון חדש ↗'); a.href = url; a.target = '_blank'; a.onclick = (e) => e.stopPropagation();
  lb.append(img, a); lb.onclick = () => lb.remove(); document.body.append(lb);
}
addEventListener('keydown', (e) => { if (e.key === 'Escape') { $('#lightbox') && $('#lightbox').remove(); closePops(); } });

function serverModal() {
  modal((m, close) => {
    m.append(el('h3', null, 'שרת חדש'), el('div', 'sub', 'שרת הוא המקום שלכם ושל החברים לדבר ולשחק ביחד'));
    m.append(el('label', 'l', 'שם השרת'));
    const n = el('input', 'field'); n.maxLength = 40; n.value = `השרת של ${me.username}`; m.append(n);
    const c = el('button', 'btn full', 'יצירת שרת'); m.append(c);
    m.append(el('div', 'divider', 'או'));
    m.append(el('label', 'l', 'הצטרפות עם קוד הזמנה'));
    const row = el('div', 'code'); const code = el('input', 'field'); code.placeholder = 'aB3xY'; const j = el('button', 'btn gray', 'הצטרפות'); row.append(code, j); m.append(row);
    const er = el('div', 'err'); m.append(er);
    c.onclick = () => { if (!n.value.trim()) return; socket.emit('create-server', n.value, (s) => { addServer(s); close(); selectServer(s.id); setTimeout(() => inviteModal(s), 250); }); };
    j.onclick = () => socket.emit('join-server', code.value, (r) => { if (r.error) return er.textContent = r.error; addServer(r.server); Object.assign(voiceState, r.voice); close(); selectServer(r.server.id); toast(`הצטרפת ל-${r.server.name} 🎉`); });
    code.onkeydown = (e) => { if (e.key === 'Enter') j.click(); };
    n.onkeydown = (e) => { if (e.key === 'Enter') c.click(); };
  });
}
function inviteModal(s) {
  modal((m, close) => {
    m.append(el('h3', null, 'הזמנת חברים ל-' + s.name), el('div', 'sub', 'שלחו לחברים את הקוד. הם ילחצו על + בצד ויכניסו אותו'));
    const row = el('div', 'code'); const f = el('input', 'field'); f.value = s.invite; f.readOnly = true; const b = el('button', 'btn', 'העתקה');
    b.onclick = () => { navigator.clipboard.writeText(s.invite).then(() => { b.textContent = 'הועתק ✓'; }).catch(() => { f.select(); }); }; row.append(f, b); m.append(row);
    const r = el('div', 'row'); const c = el('button', 'btn gray', 'סגירה'); c.onclick = close; r.append(c); m.append(r);
  });
}
function channelModal(type) {
  modal((m, close) => {
    m.append(el('h3', null, 'ערוץ חדש'));
    const ch = el('div', 'choice');
    for (const [t, l, ic] of [['text', 'טקסט', 'hash'], ['voice', 'קול ווידאו', 'volume']]) { const lb = el('label'); const r = el('input'); r.type = 'radio'; r.name = 'ct'; r.value = t; r.checked = t === type; lb.append(r); lb.insertAdjacentHTML('beforeend', I(ic)); lb.append(l); ch.append(lb); }
    m.append(el('label', 'l', 'סוג הערוץ'), ch, el('label', 'l', 'שם הערוץ'));
    const n = el('input', 'field'); n.maxLength = 30; n.placeholder = 'ערוץ-חדש'; m.append(n);
    const row = el('div', 'row'); const cancel = el('button', 'btn gray', 'ביטול'); const ok = el('button', 'btn', 'יצירת ערוץ'); row.append(cancel, ok); m.append(row);
    cancel.onclick = close;
    ok.onclick = () => { if (!n.value.trim()) return; socket.emit('create-channel', { serverId: cur.server, name: n.value, type: m.querySelector('input[name=ct]:checked').value }); close(); };
    n.onkeydown = (e) => { if (e.key === 'Enter') ok.click(); };
  });
}
function serverMenu(e) {
  e.stopPropagation(); if ($('.menu')) return closePops();
  const s = servers.get(cur.server); const mn = el('div', 'menu');
  const item = (t, ic, f, cls) => { const b = el('button', cls, t); b.insertAdjacentHTML('beforeend', I(ic)); b.onclick = () => { closePops(); f(); }; mn.append(b); };
  if (!s.isLobby) item('הזמנת חברים', 'invite', () => inviteModal(s));
  if (s.ownerId === me.id) {
    item('ערוץ חדש', 'plusCircle', () => channelModal('text'));
    item('שינוי שם השרת', 'edit', () => { const n = prompt('שם חדש לשרת:', s.name); if (n && n.trim()) socket.emit('rename-server', { serverId: s.id, name: n }); });
    item('מחיקת השרת', 'trash', () => { if (confirm(`למחוק את "${s.name}" לתמיד? כל ההודעות יימחקו.`)) socket.emit('delete-server', s.id); }, 'red');
  } else if (!s.isLobby) item('עזיבת השרת', 'door', () => { if (confirm(`לעזוב את "${s.name}"?`)) socket.emit('leave-server', s.id); }, 'red');
  else item('זה הלובי הציבורי. כולם כאן 🙂', 'compass', () => {});
  $('#side').append(mn); setTimeout(() => document.addEventListener('click', closePopsOutside));
}

// ---------- פרופיל ----------
function showProfile(u, anchor) {
  closePops(); u = users.get(u.id) || u;
  const p = el('div', 'profile'); const ban = el('div', 'banner'); ban.style.background = `linear-gradient(135deg, ${u.color}, ${u.color}88)`;
  const pav = avatar(u, 'pav', u.id === me.id ? true : isOnline(u.id));
  const pb = el('div', 'pb'); pb.append(el('div', 'pn', u.username), el('div', 'pa', u.about || ''));
  const btns = el('div', 'pbtns');
  if (u.id === me.id) { const b = el('button', 'btn sm', 'עריכת פרופיל'); b.onclick = settingsModal; btns.append(b); }
  else {
    const m = el('button', 'btn sm'); m.innerHTML = I('message'); m.append('הודעה'); m.onclick = () => { closePops(); openDm(u.id); }; btns.append(m);
    const isF = friends.friends.some(f => f.id === u.id), out = friends.outgoing.some(f => f.id === u.id), inc = friends.incoming.some(f => f.id === u.id);
    const fb = el('button', 'btn gray sm', isF ? 'חברים ✓' : out ? 'נשלחה בקשה' : inc ? 'אישור חברות' : 'הוספת חבר');
    fb.disabled = isF || out;
    fb.onclick = () => { socket.emit('friend-request', u.username, (r) => { toast(r.ok || r.error); closePops(); }); };
    btns.append(fb);
  }
  pb.append(btns); p.append(ban, pav, pb); document.body.append(p);
  const r = anchor.getBoundingClientRect();
  let left = r.left - 310; if (left < 8) left = Math.min(innerWidth - 308, r.right + 10);
  p.style.left = Math.max(8, left) + 'px'; p.style.top = Math.max(8, Math.min(innerHeight - p.offsetHeight - 8, r.top)) + 'px';
  setTimeout(() => document.addEventListener('click', closePopsOutside));
}
const SWATCHES = ['#7c5cff', '#ff4fa3', '#2ed47a', '#ffb020', '#ff5a5f', '#22b8f0', '#a259ff', '#14c9a6', '#ff7a45', '#5b8cff', '#e84393', '#636e72'];
function settingsModal(devicesFirst) {
  closePops();
  if (devicesFirst === true) return modal((m, close) => { m.append(el('h3', null, 'מיקרופון, מצלמה ורמקולים')); devicesSection(m, close); const r = el('div', 'row'); const c = el('button', 'btn gray sm', 'סגירה'); c.onclick = close; r.append(c); m.append(r); });
  modal((m, close) => {
    let draft = { color: me.color, about: me.about || '', avatar: me.avatar || null };
    m.append(el('h3', null, 'הפרופיל שלי'));
    const ae = el('div', 'avedit'); let av = avatar({ ...me, ...draft }); const col = el('div', 'col');
    const up = el('button', 'btn sm', 'העלאת תמונה'); const rm = el('button', 'btn gray sm', 'הסרת תמונה');
    const fi = el('input'); fi.type = 'file'; fi.accept = 'image/png,image/jpeg,image/gif,image/webp'; fi.className = 'hidden';
    const refresh = () => { const n = avatar({ ...me, ...draft }); av.replaceWith(n); av = n; rm.classList.toggle('hidden', !draft.avatar); };
    up.onclick = () => fi.click();
    fi.onchange = () => { const f = fi.files[0]; if (!f) return; if (f.size > 10485760) return toast('התמונה גדולה מדי'); up.disabled = true; up.textContent = 'מעלה…'; uploadFile(f).then(r => { draft.avatar = r.id; refresh(); }).catch(e => toast(e.message)).finally(() => { up.disabled = false; up.textContent = 'העלאת תמונה'; }); };
    rm.onclick = () => { draft.avatar = null; refresh(); };
    col.append(up, rm, fi); ae.append(av, col); m.append(ae); refresh();
    m.append(el('label', 'l', 'צבע'));
    const sw = el('div', 'swatches');
    for (const c of SWATCHES) { const b = el('button', c === draft.color ? 'on' : ''); b.style.background = c; b.onclick = () => { draft.color = c; $$('button', sw).forEach(x => x.classList.toggle('on', x === b)); refresh(); }; sw.append(b); }
    m.append(sw);
    m.append(el('label', 'l', 'עליי / סטטוס'));
    const ab = el('textarea', 'field'); ab.maxLength = 140; ab.value = draft.about; ab.placeholder = 'משחק/ת עכשיו ב… 🎮'; ab.oninput = () => draft.about = ab.value; m.append(ab);
    const save = el('button', 'btn full', 'שמירה'); save.onclick = () => socket.emit('profile', draft, (u) => { me = { ...me, ...u }; putUser(u); renderMe(); toast('הפרופיל נשמר ✓'); close(); }); m.append(save);
    m.append(el('div', 'divider', 'מיקרופון, מצלמה ורמקולים'));
    devicesSection(m, close);
    m.append(el('div', 'divider', 'שינוי סיסמה'));
    const o = el('input', 'field'); o.type = 'password'; o.placeholder = 'סיסמה נוכחית'; o.autocomplete = 'current-password';
    const nw = el('input', 'field'); nw.type = 'password'; nw.placeholder = 'סיסמה חדשה'; nw.autocomplete = 'new-password'; nw.style.marginTop = '8px';
    const pe = el('div', 'err'); const pbtn = el('button', 'btn gray sm', 'עדכון סיסמה'); pbtn.style.marginTop = '8px';
    pbtn.onclick = () => socket.emit('password', { oldPw: o.value, newPw: nw.value }, (r) => { pe.className = r.ok ? 'err ok' : 'err'; pe.textContent = r.ok || r.error; if (r.ok) { o.value = nw.value = ''; } });
    m.append(o, nw, pbtn, pe);
    const row = el('div', 'row'); const lo = el('button', 'btn danger sm'); lo.innerHTML = I('logout'); lo.append('התנתקות'); lo.onclick = logout; const c = el('button', 'btn gray sm', 'סגירה'); c.onclick = close; row.append(lo, c); m.append(row);
  });
}

// ============ התראות וצלילים ============
let actx;
function tone(seq, vol = 0.07) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    let t = actx.currentTime;
    for (const [f, d] of seq) { const o = actx.createOscillator(), g = actx.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d); t += d * 0.8; }
  } catch {}
}
function notify(body, title, u, onClick) {
  tone([[880, 0.12], [1320, 0.18]]);
  if (document.hidden && 'Notification' in window && Notification.permission === 'granted') {
    try { const n = new Notification(title, { body, tag: title }); n.onclick = () => { focus(); onClick && onClick(); n.close(); }; } catch {}
  } else if (!document.hidden && onClick === undefined) toast(body);
}

// ============ קול, וידאו ושיתוף מסך (WebRTC) ============
const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }] };
const vc = { channel: null, mic: null, muted: localStorage.getItem('cc_muted') === '1', deaf: false, peers: new Map(), camTrack: null, screenTracks: [], camHolder: null, screenHolder: null, ctx: null, timer: null };
const speaking = new Set();
const videoEls = new Map();
let focusKey = null;

async function joinVoice(cid, withCam) {
  if (vc.channel === cid) { if (withCam && !vc.camTrack) toggleCam(); return; }
  if (!navigator.mediaDevices || !window.RTCPeerConnection) return toast('הדפדפן לא תומך בשיחות כאן (צריך https או localhost)');
  if (vc.channel) leaveVoice(true);
  try { vc.mic = await navigator.mediaDevices.getUserMedia({ audio: micConstraints() }); }
  catch { vc.mic = null; toast('אין גישה למיקרופון. נכנסת במצב האזנה בלבד 🎧'); }
  vc.camHolder = new MediaStream(); vc.screenHolder = new MediaStream();
  socket.emit('voice-join', cid, async (res) => {
    if (res.error) { stopTracks(); return toast(res.error); }
    vc.channel = cid; applyMute();
    for (const sid of res.peers) makePeer(sid);
    startSpeakingDetector();
    tone([[523, 0.1], [784, 0.16]]);
    syncCallBar(); renderHead(); renderStage();
    if (withCam) toggleCam();
  });
}
function stopTracks() {
  if (vc.mic) vc.mic.getTracks().forEach(t => t.stop()); vc.mic = null;
  if (vc.camTrack) vc.camTrack.stop(); vc.camTrack = null;
  vc.screenTracks.forEach(t => t.stop()); vc.screenTracks = [];
}
function leaveVoice(silent) {
  if (!vc.channel) return;
  socket.emit('voice-leave'); vc.channel = null;
  for (const sid of [...vc.peers.keys()]) closePeer(sid);
  stopTracks(); clearInterval(vc.timer); if (vc.ctx) { vc.ctx.close().catch(() => {}); vc.ctx = null; }
  videoEls.clear(); focusKey = null;
  if (!silent) tone([[784, 0.1], [523, 0.18]]);
  syncCallBar(); renderHead(); renderStage();
}
function sig(to, data) { socket.emit('voice-signal', { to, data }); }
function makePeer(sid) {
  const pc = new RTCPeerConnection(ICE);
  const peer = { pc, polite: socket.id < sid, makingOffer: false, ignoreOffer: false, streams: {}, audios: {}, senders: {} };
  vc.peers.set(sid, peer);
  if (vc.mic && vc.mic.getAudioTracks()[0]) peer.senders.mic = pc.addTrack(vc.mic.getAudioTracks()[0], vc.mic);
  else pc.addTransceiver('audio', { direction: 'recvonly' });
  if (vc.camTrack) peer.senders.cam = pc.addTrack(vc.camTrack, vc.camHolder);
  for (const t of vc.screenTracks) peer.senders['scr_' + t.kind] = pc.addTrack(t, vc.screenHolder);
  pc.onnegotiationneeded = async () => {
    try { peer.makingOffer = true; await pc.setLocalDescription(); sig(sid, { sdp: pc.localDescription }); }
    catch (e) { console.warn(e); } finally { peer.makingOffer = false; }
  };
  pc.onicecandidate = (e) => { if (e.candidate) sig(sid, { candidate: e.candidate }); };
  pc.ontrack = (e) => {
    const st = e.streams[0] || new MediaStream([e.track]);
    peer.streams[st.id] = st;
    if (e.track.kind === 'audio') {
      let a = peer.audios[st.id];
      if (!a) { a = new Audio(); a.autoplay = true; peer.audios[st.id] = a; $('#audios').append(a); }
      a.srcObject = st; a.muted = vc.deaf; applySink(a); a.play().catch(() => toast('לחצו בכל מקום בעמוד כדי לשמוע 🔈'));
    }
    renderStage();
  };
  pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') { pc.restartIce && pc.restartIce(); toast('בעיית חיבור עם אחד המשתתפים, מנסה שוב…'); } };
  return peer;
}
async function onSignal({ from, data }) {
  if (!vc.channel) return;
  const peer = vc.peers.get(from) || makePeer(from);
  const pc = peer.pc;
  try {
    if (data.sdp) {
      const collision = data.sdp.type === 'offer' && (peer.makingOffer || pc.signalingState !== 'stable');
      peer.ignoreOffer = !peer.polite && collision;
      if (peer.ignoreOffer) return;
      await pc.setRemoteDescription(data.sdp);
      if (data.sdp.type === 'offer') { await pc.setLocalDescription(); sig(from, { sdp: pc.localDescription }); }
    } else if (data.candidate) {
      try { await pc.addIceCandidate(data.candidate); } catch (e) { if (!peer.ignoreOffer) console.warn(e); }
    }
  } catch (e) { console.warn('signal', e); }
}
function closePeer(sid) {
  const p = vc.peers.get(sid); if (!p) return;
  p.pc.close(); Object.values(p.audios).forEach(a => { a.srcObject = null; a.remove(); });
  vc.peers.delete(sid); speaking.delete(sid); renderStage();
}
function sendStatus() {
  if (!vc.channel) return;
  socket.emit('voice-status', { muted: vc.muted || !vc.mic, deaf: vc.deaf, cam: !!vc.camTrack, screen: !!vc.screenTracks.length, camId: vc.camHolder ? vc.camHolder.id : '', screenId: vc.screenHolder ? vc.screenHolder.id : '' });
}
function applyMute() {
  if (vc.mic) vc.mic.getAudioTracks().forEach(t => t.enabled = !vc.muted && !vc.deaf);
  for (const p of vc.peers.values()) Object.values(p.audios).forEach(a => a.muted = vc.deaf);
  localStorage.setItem('cc_muted', vc.muted ? '1' : '0');
  applyMuteUi(); sendStatus();
}
function applyMuteUi() {
  const mo = vc.muted || vc.deaf;
  const mb = $('#muteBtn'); mb.innerHTML = I(mo ? 'micOff' : 'mic'); mb.classList.toggle('off', mo);
  const db = $('#deafBtn'); db.innerHTML = I(vc.deaf ? 'headOff' : 'head'); db.classList.toggle('off', vc.deaf);
}
const toggleMute = () => { if (vc.channel && !vc.mic) return setMic(devPref.mic, true); if (vc.deaf) { vc.deaf = false; vc.muted = false; } else vc.muted = !vc.muted; applyMute(); tone([[vc.muted ? 400 : 600, 0.08]], 0.05); renderStage(); };
const toggleDeaf = () => { vc.deaf = !vc.deaf; applyMute(); tone([[vc.deaf ? 350 : 650, 0.08]], 0.05); renderStage(); };
$('#muteBtn').onclick = toggleMute; $('#deafBtn').onclick = toggleDeaf;

async function toggleCam() {
  if (!vc.channel) return;
  if (vc.camTrack) {
    vc.camTrack.stop(); vc.camTrack = null;
    for (const p of vc.peers.values()) if (p.senders.cam) p.senders.cam.replaceTrack(null);
  } else {
    let s;
    try { s = await navigator.mediaDevices.getUserMedia({ video: camConstraints() }); }
    catch { return toast('אין גישה למצלמה 📷'); }
    if (!vc.channel) return s.getTracks().forEach(t => t.stop());
    vc.camTrack = s.getVideoTracks()[0];
    for (const p of vc.peers.values()) { if (p.senders.cam) p.senders.cam.replaceTrack(vc.camTrack); else p.senders.cam = p.pc.addTrack(vc.camTrack, vc.camHolder); }
  }
  sendStatus(); syncCallBar(); renderStage();
}
async function toggleScreen() {
  if (!vc.channel) return;
  if (vc.screenTracks.length) return stopScreen();
  if (!navigator.mediaDevices.getDisplayMedia) return toast('שיתוף מסך לא נתמך בדפדפן הזה (בטלפון זה בדרך כלל לא עובד)');
  let s;
  try { s = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 30 } }, audio: true }); }
  catch { return; }
  if (!vc.channel) return s.getTracks().forEach(t => t.stop());
  vc.screenTracks = s.getTracks();
  const v = s.getVideoTracks()[0]; if (v) { v.contentHint = 'detail'; v.onended = stopScreen; }
  for (const p of vc.peers.values()) for (const t of vc.screenTracks) {
    const k = 'scr_' + t.kind;
    if (p.senders[k]) p.senders[k].replaceTrack(t); else p.senders[k] = p.pc.addTrack(t, vc.screenHolder);
  }
  sendStatus(); syncCallBar(); renderStage(); tone([[660, 0.1], [990, 0.14]]);
}
function stopScreen() {
  vc.screenTracks.forEach(t => t.stop()); vc.screenTracks = [];
  for (const p of vc.peers.values()) for (const k of ['scr_video', 'scr_audio']) if (p.senders[k]) p.senders[k].replaceTrack(null);
  sendStatus(); syncCallBar(); renderStage();
}
$('#cbCam').onclick = toggleCam; $('#cbScreen').onclick = toggleScreen; $('#cbLeave').onclick = () => leaveVoice();
$('#cbName').onclick = () => { const f = findChannel(vc.channel); if (!f) return; f.dm ? goHome(f.dm.id) : selectServer(f.s.id, f.c.id); };
function syncCallBar() {
  $('#callBar').classList.toggle('hidden', !vc.channel);
  if (!vc.channel) return;
  const f = findChannel(vc.channel);
  $('#cbName').textContent = !f ? '' : f.dm ? `שיחה עם ${(users.get(f.dm.other.id) || f.dm.other).username}` : `${f.c.name} / ${f.s.name}`;
  $('#cbCam').innerHTML = I(vc.camTrack ? 'video' : 'videoOff'); $('#cbCam').classList.toggle('on', !!vc.camTrack);
  $('#cbScreen').innerHTML = I('screen'); $('#cbScreen').classList.toggle('on', !!vc.screenTracks.length);
}
function startSpeakingDetector() {
  if (!vc.mic) return;
  try {
    vc.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const an = vc.ctx.createAnalyser(); an.fftSize = 512; vc.ctx.createMediaStreamSource(vc.mic).connect(an);
    const buf = new Uint8Array(an.fftSize); let on = false, quiet = 0;
    vc.timer = setInterval(() => {
      an.getByteTimeDomainData(buf); let sum = 0; for (const v of buf) { const d = (v - 128) / 128; sum += d * d; }
      const loud = Math.sqrt(sum / buf.length) > 0.035 && !vc.muted && !vc.deaf;
      if (loud) { quiet = 0; if (!on) { on = true; socket.emit('voice-speaking', true); } }
      else if (on && ++quiet > 5) { on = false; socket.emit('voice-speaking', false); }
    }, 90);
  } catch {}
}

// ---------- בחירת מכשירים ----------
const devPref = (() => { try { return JSON.parse(localStorage.getItem('cc_dev') || '{}'); } catch { return {}; } })();
const saveDev = () => localStorage.setItem('cc_dev', JSON.stringify(devPref));
const micConstraints = () => ({ echoCancellation: true, noiseSuppression: true, autoGainControl: true, ...(devPref.mic ? { deviceId: { ideal: devPref.mic } } : {}) });
const camConstraints = () => ({ width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30 }, ...(devPref.cam ? { deviceId: { ideal: devPref.cam } } : {}) });
const canSink = 'setSinkId' in HTMLMediaElement.prototype;
function applySink(a) { if (canSink && devPref.spk) a.setSinkId(devPref.spk).catch(() => {}); }
function allAudios() { const out = []; for (const p of vc.peers.values()) out.push(...Object.values(p.audios)); return out; }
async function setMic(id, retry) {
  devPref.mic = id || ''; saveDev();
  if (!vc.channel) return;
  let s;
  try { s = await navigator.mediaDevices.getUserMedia({ audio: micConstraints() }); }
  catch { return toast(retry ? 'עדיין אין גישה למיקרופון. צריך לאשר אותו בהגדרות הדפדפן (סמל המנעול ליד הכתובת) 🎙️' : 'לא הצלחתי לפתוח את המיקרופון הזה'); }
  if (!vc.channel) return s.getTracks().forEach(t => t.stop());
  const old = vc.mic; vc.mic = s; const t = s.getAudioTracks()[0];
  for (const p of vc.peers.values()) { if (p.senders.mic) p.senders.mic.replaceTrack(t); else p.senders.mic = p.pc.addTrack(t, vc.mic); }
  if (old) old.getTracks().forEach(x => x.stop());
  clearInterval(vc.timer); if (vc.ctx) { vc.ctx.close().catch(() => {}); vc.ctx = null; }
  if (retry) vc.muted = false;
  startSpeakingDetector(); applyMute(); renderStage();
  if (retry) toast('המיקרופון מחובר 🎙️');
}
async function setCam(id) {
  devPref.cam = id || ''; saveDev();
  if (!vc.camTrack) return;
  let s;
  try { s = await navigator.mediaDevices.getUserMedia({ video: camConstraints() }); } catch { return toast('לא הצלחתי לפתוח את המצלמה הזו'); }
  const old = vc.camTrack; vc.camTrack = s.getVideoTracks()[0];
  for (const p of vc.peers.values()) if (p.senders.cam) p.senders.cam.replaceTrack(vc.camTrack);
  old.stop(); videoEls.delete('local-cam'); renderStage();
}
function setSpk(id) { devPref.spk = id || ''; saveDev(); allAudios().forEach(applySink); }
function devicesSection(m, close) {
  const box = el('div'); m.append(box);
  let testStream = null, testCtx = null, raf = 0;
  const stopTest = () => { cancelAnimationFrame(raf); if (testStream) testStream.getTracks().forEach(t => t.stop()); testStream = null; if (testCtx) testCtx.close().catch(() => {}); testCtx = null; };
  close.onClose(stopTest);
  async function render() {
    stopTest(); box.replaceChildren();
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) { box.append(el('div', 'sub', 'הדפדפן הזה לא מאפשר לבחור מכשירים.')); return; }
    let devs = await navigator.mediaDevices.enumerateDevices();
    if (!devs.some(d => d.kind === 'audioinput' && d.label)) {
      box.append(el('div', 'sub', 'כדי לראות את שמות המכשירים צריך לאשר גישה למיקרופון.'));
      const b = el('button', 'btn sm', 'אישור גישה למיקרופון'); b.onclick = async () => { try { const s = await navigator.mediaDevices.getUserMedia({ audio: true }); s.getTracks().forEach(t => t.stop()); render(); } catch { toast('הגישה נחסמה. צריך לאשר אותה בסמל המנעול ליד כתובת האתר'); } };
      box.append(b); return;
    }
    const make = (label, kind, cur, onChange) => {
      const list = devs.filter(d => d.kind === kind); if (!list.length) return null;
      box.append(el('label', 'l', label));
      const sel = el('select', 'field');
      const def = el('option', null, 'ברירת המחדל של המחשב'); def.value = ''; sel.append(def);
      list.filter(d => d.deviceId && d.deviceId !== 'default' && d.deviceId !== 'communications').forEach((d, i) => { const o = el('option', null, d.label || `מכשיר ${i + 1}`); o.value = d.deviceId; sel.append(o); });
      sel.value = [...sel.options].some(o => o.value === cur) ? cur : '';
      sel.onchange = () => onChange(sel.value);
      box.append(sel); return sel;
    };
    const micSel = make('🎙️ מיקרופון', 'audioinput', devPref.mic || '', (v) => { setMic(v); startTest(v); });
    const meter = el('div', 'meter'); const bar = el('i'); meter.append(bar);
    if (micSel) { box.append(meter); box.append(el('div', 'edithint', 'תדבר/י: אם הפס זז, המיקרופון עובד ✓')); }
    make('📷 מצלמה', 'videoinput', devPref.cam || '', setCam);
    if (canSink) make('🔊 רמקולים / אוזניות', 'audiooutput', devPref.spk || '', setSpk);
    const startTest = async (id) => {
      stopTest();
      try { testStream = await navigator.mediaDevices.getUserMedia({ audio: { ...(id ? { deviceId: { ideal: id } } : {}) } }); } catch { return; }
      if (!box.isConnected) return stopTest();
      testCtx = new (window.AudioContext || window.webkitAudioContext)(); const an = testCtx.createAnalyser(); an.fftSize = 512;
      testCtx.createMediaStreamSource(testStream).connect(an); const buf = new Uint8Array(512);
      const loop = () => { an.getByteTimeDomainData(buf); let s = 0; for (const v of buf) { const d = (v - 128) / 128; s += d * d; } bar.style.width = Math.min(100, Math.sqrt(s / buf.length) * 400) + '%'; raf = requestAnimationFrame(loop); };
      loop();
    };
    if (micSel) startTest(devPref.mic);
  }
  render();
}

// ---------- במת השיחה ----------
function getVideo(key, stream, mirror) {
  let v = videoEls.get(key);
  if (!v) { v = el('video'); v.autoplay = true; v.playsInline = true; v.muted = true; videoEls.set(key, v); }
  if (v.srcObject !== stream) { v.srcObject = stream; v.play().catch(() => {}); }
  v.classList.toggle('mirror', !!mirror);
  return v;
}
function makeTile(key, u, opts = {}) {
  const t = el('div', 'tile' + (opts.screen ? ' screen' : '') + (opts.speaking ? ' speaking' : '') + (opts.calling ? ' calling' : ''));
  if (opts.sid && !opts.screen) t.dataset.sid = opts.sid;
  if (opts.stream) t.append(getVideo(key, opts.stream, opts.mirror)); else t.append(avatar(u));
  const tag = el('div', 'tag'); if (opts.muted) tag.innerHTML = I('micOff'); tag.append(opts.label || u.username); t.append(tag);
  if (opts.screen) t.append(el('span', 'live', 'LIVE'));
  if (opts.stream) { const fs = ib('fs', 'maximize', 'מסך מלא', (e) => { e.stopPropagation(); (t.requestFullscreen || t.webkitRequestFullscreen).call(t); }); t.append(fs); }
  t.onclick = () => { focusKey = focusKey === key ? null : key; renderStage(); };
  return t;
}
function renderStage() {
  const st = $('#stage');
  const f = cur.channel && findChannel(cur.channel);
  const cid = f && (f.dm ? f.dm.id : f.c.type === 'voice' ? f.c.id : null);
  const list = cid ? (voiceState[cid] || []) : [];
  const inThis = vc.channel && vc.channel === cid;
  const show = cid && (f.c ? true : (list.length || inThis));
  if (!show) { st.className = 'hidden'; st.replaceChildren(); return; }
  st.className = f.dm ? 'dock' : 'full';
  st.replaceChildren();
  const tiles = el('div'); tiles.id = 'tiles';
  const all = [];
  for (const p of list) {
    const u = userById(p.userId); const mine = p.sid === socket.id; const peer = vc.peers.get(p.sid);
    let camStream = null, scrStream = null;
    if (mine) { if (vc.camTrack) camStream = new MediaStream([vc.camTrack]); if (vc.screenTracks.length) scrStream = new MediaStream(vc.screenTracks.filter(t => t.kind === 'video')); }
    else if (peer) { if (p.cam) camStream = peer.streams[p.camId] || null; if (p.screen) scrStream = peer.streams[p.screenId] || null; }
    if (mine && camStream) { const k = 'local-cam'; const old = videoEls.get(k); if (old && old.srcObject && old.srcObject.getVideoTracks()[0] === vc.camTrack) camStream = old.srcObject; }
    if (mine && scrStream) { const k = 'local-scr'; const old = videoEls.get(k); if (old && old.srcObject && old.srcObject.getVideoTracks()[0] === vc.screenTracks.find(t => t.kind === 'video')) scrStream = old.srcObject; }
    const ck = mine ? 'local-cam' : p.sid + ':cam', sk = mine ? 'local-scr' : p.sid + ':scr';
    if (p.screen && scrStream) all.push([sk, makeTile(sk, u, { stream: scrStream, screen: true, label: `המסך של ${u.username}` })]);
    all.push([ck, makeTile(ck, u, { sid: p.sid, stream: p.cam && camStream, mirror: mine, speaking: speaking.has(p.sid), muted: p.muted || p.deaf, label: u.username + (mine ? ' (את/ה)' : '') })]);
  }
  if (f.dm && inThis && list.length <= 1) { const o = users.get(f.dm.other.id) || f.dm.other; all.push(['calling', makeTile('calling', o, { calling: true, label: `מתקשר/ת ל${o.username}…` })]); }
  if (focusKey && all.some(([k]) => k === focusKey)) { tiles.classList.add('focus'); all.filter(([k]) => k === focusKey).forEach(([, t]) => tiles.append(t)); }
  else { focusKey = null; all.forEach(([, t]) => tiles.append(t)); }
  if (!all.length) { const j = el('div', 'joinWrap'); j.append(el('h3', null, f.c ? f.c.name : ''), el('p', null, 'אין אף אחד בשיחה. תהיו הראשונים!')); tiles.append(j); }
  st.append(tiles);
  if (inThis) {
    const c = el('div', 'vcontrols');
    const mo = vc.muted || vc.deaf || !vc.mic;
    c.append(ib(mo ? 'off' : '', mo ? 'micOff' : 'mic', 'מיקרופון', toggleMute), ib(vc.deaf ? 'off' : '', vc.deaf ? 'headOff' : 'head', 'שמע', toggleDeaf),
      ib(vc.camTrack ? 'on' : '', vc.camTrack ? 'video' : 'videoOff', 'מצלמה', toggleCam), ib(vc.screenTracks.length ? 'on' : '', 'screen', 'שיתוף מסך', toggleScreen),
      ib('', 'settings', 'הגדרות מיקרופון ומצלמה', () => settingsModal(true)), ib('hang', 'hangup', 'ניתוק', () => leaveVoice()));
    st.append(c);
  } else {
    const b = el('button', 'btn green'); b.innerHTML = I(f.dm ? 'phone' : 'volume'); b.append(f.dm ? 'הצטרפות לשיחה' : 'הצטרפות לערוץ הקול'); b.style.padding = '13px 28px'; b.style.borderRadius = '30px';
    b.onclick = () => joinVoice(cid); st.append(b);
  }
}
addEventListener('beforeunload', () => { if (vc.channel) socket.emit('voice-leave'); });

// ---------- שיחה נכנסת ----------
let ringing = null, ringTimer = null;
function onRing({ channelId, from }) {
  putUser(from);
  if (vc.channel === channelId || ringing) return;
  ringing = { channelId, from };
  const r = el('div'); r.id = 'ring'; const c = el('div', 'rc');
  c.append(avatar(from), el('h3', null, from.username), el('p', null, 'מתקשר/ת אליך…'));
  const rb = el('div', 'rb');
  const no = ib('', 'hangup', 'דחייה', () => { socket.emit('ring-decline', channelId); stopRing(); }); no.style.background = 'var(--red)';
  const yes = ib('', 'phone', 'מענה', () => { stopRing(); socket.emit('open-dm', from.id, (res) => { if (res.dm) { addDm(res.dm); goHome(res.dm.id); joinVoice(res.dm.id); } }); }); yes.style.background = 'var(--green)';
  rb.append(no, yes); c.append(rb); r.append(c); document.body.append(r);
  const ringOnce = () => tone([[660, 0.25], [880, 0.25], [660, 0.25], [880, 0.35]], 0.06);
  ringOnce(); ringTimer = setInterval(ringOnce, 2200);
  setTimeout(() => { if (ringing && ringing.channelId === channelId) stopRing(); }, 45000);
  if (document.hidden && 'Notification' in window && Notification.permission === 'granted') { try { new Notification('שיחה נכנסת', { body: `${from.username} מתקשר/ת אליך` }); } catch {} }
}
function stopRing() { ringing = null; clearInterval(ringTimer); $('#ring') && $('#ring').remove(); }

// ============ התחלה ============
applyMuteUi();
const saved = localStorage.getItem('cc_token');
if (saved) start(saved);
