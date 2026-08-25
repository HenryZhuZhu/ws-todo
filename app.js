/* ============================================================
   peerup 任务 — 原型交互层
   ============================================================ */

/* ---------- 图标 ---------- */
const P = {
  home: 'M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  task: 'M9 11l2 2 4-4M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z',
  apps: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  book: 'M4 4.5A1.5 1.5 0 0 1 5.5 3H19v18H5.5A1.5 1.5 0 0 1 4 19.5zM8 3v18',
  bell: 'M18 8a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7M10.5 20a1.8 1.8 0 0 0 3 0',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  plus: 'M12 5v14M5 12h14',
  chevR: 'M9 5l7 7-7 7',
  chevD: 'M5 9l7 7 7-7',
  x: 'M6 6l12 12M18 6L6 18',
  cal: 'M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6',
  flag: 'M5 21V4h13l-2.5 4L18 12H5',
  tag: 'M3 11.5V4h7.5L21 14.5 13.5 22zM7.5 7.5h.01',
  link: 'M10 13a4 4 0 0 0 5.7.4l3-3A4 4 0 0 0 13 4.7l-1.7 1.7M14 11a4 4 0 0 0-5.7-.4l-3 3A4 4 0 0 0 11 19.3l1.7-1.7',
  msg: 'M21 11.5a8 8 0 0 1-11.6 7.1L4 20l1.5-5A8 8 0 1 1 21 11.5z',
  more: 'M6 12h.01M12 12h.01M18 12h.01',
  trash: 'M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13M10 11v6M14 11v6',
  copy: 'M9 9h10v12H9zM5 15V3h10v2',
  ext: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  ai: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z',
  note: 'M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7zM14 3v4h4M9 12h6M9 16h4',
  filter: 'M3 5h18l-7 8v6l-4-2v-4z',
  sort: 'M7 4v16M7 20l-3-3M7 4l3 3M17 20V4M17 4l-3 3M17 20l3-3',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  repeat: 'M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
  users: 'M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 20v-2a4 4 0 0 0-3-3.9M16 2.1a4 4 0 0 1 0 7.8',
  check: 'M4 12.5l5 5L20 6.5',
  split: 'M6 3v6a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v6M18 3l3 3-3 3M18 15l3 3-3 3',
  inbox: 'M4 13h4l2 3h4l2-3h4M4 13l2.5-8h11L20 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z',
  alert: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v5M12 16.5h.01',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 7.5h.01',
  zap: 'M13 2L4 14h7l-1 8 9-12h-7z',
  bot: 'M9 11h.01M15 11h.01M12 3v3M6 6h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM9 18v2M15 18v2',
  ticket: 'M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4zM12 8v8',
  send: 'M4 12l16-8-6 8 6 8z',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  play: 'M6 4l14 8-14 8z',
  route: 'M9 5h6a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h7',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
};

function I(n, s = 15, sw = 1.7) {
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="${P[n] || ''}"/></svg>`;
}

/* ---------- 工具 ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const WEEKD = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const uid = (p = 'x') => p + Math.random().toString(36).slice(2, 8);

function dayDiff(ts) { const d = new Date(ts); d.setHours(0, 0, 0, 0); return Math.round((d.getTime() - T0) / DAY); }

function fmtDue(due, status) {
  if (!due) return null;
  const diff = dayDiff(due.ts);
  const d = new Date(due.ts);
  const time = due.isAllDay ? '' : ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  let text;
  if (diff === 0) text = '今天' + time;
  else if (diff === 1) text = '明天' + time;
  else if (diff === -1) text = '昨天' + time;
  else if (diff > 1 && diff < 7) text = WEEKD[d.getDay()] + time;
  else if (diff < -1 && diff > -7) text = `逾期 ${-diff} 天`;
  else text = `${d.getMonth() + 1}月${d.getDate()}日` + time;
  const closed = status === '已完成' || status === '已取消';
  let tone = null;
  if (!closed) { if (due.ts < Date.now()) tone = 'danger'; else if (diff === 0) tone = 'warn'; }
  return { text, tone, diff };
}

function fmtTime(ts) {
  const diff = dayDiff(ts), d = new Date(ts);
  const hm = pad(d.getHours()) + ':' + pad(d.getMinutes());
  if (diff === 0) return '今天 ' + hm;
  if (diff === -1) return '昨天 ' + hm;
  return `${d.getMonth() + 1}月${d.getDate()}日 ${hm}`;
}

const U = (id) => USERS[id] || null;
const userMark = (user) => user.name.slice(-2);
const avatar = (id, cls = '') => {
  const u = U(id);
  if (!u) return `<div class="avatar is-empty ${cls}">${I('user', 11)}</div>`;
  return `<div class="avatar ${cls}" style="background:${u.color}" title="${esc(u.name)}">${esc(userMark(u))}</div>`;
};

/* ---------- 状态 ---------- */
const S = {
  view: 'tasks',
  nav: { kind: 'smart', key: 'mine' },
  noteId: 'n1',
  projPage: 'p1',
  tabs: [{ id: 'tab1', title: '任务', view: 'tasks' }],
  activeTab: 'tab1',
  sel: null,
  groupBy: 'due',
  sortBy: 'due',
  showDone: false,
  search: '',
  filterAssignee: null,
  collapsed: new Set(),
  expanded: new Set(['t4', 't25']),
  copilot: false,
  cpMsgs: [],
  cpBusy: false,
  toasts: [],
  pop: null,
  modal: null,
  noteScrolls: {},
  taskDraft: null,
  quickAdding: false,
};

const getTask = (id) => TASKS.find((t) => t.id === id);
const kids = (id) => TASKS.filter((t) => t.parentId === id && !t.deleted);
const isClosed = (t) => t.status === '已完成' || t.status === '已取消';
const isOverdue = (t) => t.due && !isClosed(t) && t.due.ts < Date.now();

/* ---------- 智能分组定义 ---------- */
const SMART = {
  today:     { label: '今天',     icon: 'target', test: (t) => !isClosed(t) && t.due && dayDiff(t.due.ts) <= 0 },
  next7:     { label: '最近 7 天', icon: 'cal',    test: (t) => !isClosed(t) && t.due && dayDiff(t.due.ts) >= 0 && dayDiff(t.due.ts) <= 7 },
  mine:      { label: '我负责的',  icon: 'user',   test: (t) => !isClosed(t) && t.assignee === ME },
  assigned:  { label: '我分配的',  icon: 'split',  test: (t) => !isClosed(t) && t.creator === ME && t.assignee !== ME },
  created:   { label: '我创建的',  icon: 'plus',   test: (t) => !isClosed(t) && t.creator === ME },
  following: { label: '我关注的',  icon: 'bell',   test: (t) => !isClosed(t) && (t.followers || []).includes(ME) },
  done:      { label: '已完成',   icon: 'check',  test: (t) => t.status === '已完成' },
};

/* 当前导航对应的任务集（不含子任务，子任务跟随父任务展示） */
function scopeTasks() {
  const n = S.nav;
  let list = TASKS.filter((t) => !t.deleted);
  if (n.kind === 'smart') list = list.filter(SMART[n.key].test);
  else if (n.kind === 'personal') list = list.filter((t) => t.projectId === null && t.assignee === ME && !t.source.external);
  else if (n.kind === 'project') list = list.filter((t) => t.projectId === n.key);
  else if (n.kind === 'trash') return TASKS.filter((t) => t.deleted);
  return list;
}

function visibleTasks() {
  let list = scopeTasks();
  const isDoneNav = S.nav.kind === 'smart' && S.nav.key === 'done';
  if (!isDoneNav && S.nav.kind !== 'trash' && !S.showDone) list = list.filter((t) => !isClosed(t));
  if (S.filterAssignee) list = list.filter((t) => t.assignee === S.filterAssignee);
  if (S.search.trim()) {
    const q = S.search.trim().toLowerCase();
    list = list.filter((t) => t.title.toLowerCase().includes(q) || (t.desc || '').toLowerCase().includes(q));
  }
  // 子任务只在父任务不在列表中时独立出现
  const ids = new Set(list.map((t) => t.id));
  return list.filter((t) => !t.parentId || !ids.has(t.parentId));
}

/* ---------- 分组 ---------- */
const PRIO_ORD = { 高: 0, 中: 1, 低: 2, null: 3 };

function groupTasks(list) {
  const g = new Map();
  const put = (k, t) => { if (!g.has(k)) g.set(k, []); g.get(k).push(t); };

  if (S.groupBy === 'none') { put('全部', ...[]); g.set('全部', list); }
  else if (S.groupBy === 'due') {
    const order = ['已逾期', '今天', '明天', '本周内', '更晚', '无期限'];
    list.forEach((t) => {
      if (!t.due) return put('无期限', t);
      const d = dayDiff(t.due.ts);
      if (isOverdue(t)) put('已逾期', t);
      else if (d === 0) put('今天', t);
      else if (d === 1) put('明天', t);
      else if (d <= 7) put('本周内', t);
      else put('更晚', t);
    });
    return order.filter((k) => g.has(k)).map((k) => [k, g.get(k)]);
  }
  else if (S.groupBy === 'assignee') {
    list.forEach((t) => put(t.assignee ? U(t.assignee).name : '未指派', t));
  }
  else if (S.groupBy === 'project') {
    list.forEach((t) => put(t.projectId ? PROJECTS[t.projectId].name : '我的待办', t));
  }
  else if (S.groupBy === 'source') {
    list.forEach((t) => put(t.source.external || t.source.kind === 'IM' ? t.source.label : t.source.kind, t));
  }
  else if (S.groupBy === 'status') {
    const order = ['进行中', '待办', '已完成', '已取消'];
    list.forEach((t) => put(t.status, t));
    return order.filter((k) => g.has(k)).map((k) => [k, g.get(k)]);
  }
  return [...g.entries()];
}

function sortList(list) {
  const c = [...list];
  if (S.sortBy === 'due') {
    c.sort((a, b) => (a.due ? a.due.ts : 8e15) - (b.due ? b.due.ts : 8e15));
  } else if (S.sortBy === 'priority') {
    c.sort((a, b) => PRIO_ORD[a.priority] - PRIO_ORD[b.priority] || (a.due ? a.due.ts : 8e15) - (b.due ? b.due.ts : 8e15));
  }
  return c;
}

/* ============================================================
   渲染
   ============================================================ */

function render() {
  const currentNotePage = $('.note-page');
  if (currentNotePage && S.view === 'note') S.noteScrolls[S.noteId] = currentNotePage.scrollTop;
  if (S.taskDraft && S.taskDraft.originView !== S.view) S.taskDraft = null;

  $('#app').innerHTML = `
    ${renderRail()}
    <div class="main-col">
      ${renderTabs()}
      <div class="body">${renderBody()}</div>
    </div>
    ${S.taskDraft ? renderTaskDraft() : S.sel ? renderDrawer(getTask(S.sel)) : ''}
  `;
  renderFloat();

  if (S.view === 'note') {
    const notePage = $('.note-page');
    if (notePage) notePage.scrollTop = S.noteScrolls[S.noteId] || 0;
  }
}

/* ---------- 一级导航 ---------- */
function renderRail() {
  const unread = MESSAGES.filter((m) => m.unread).length;
  const items = [
    { k: 'home', icon: 'home', label: '首页' },
    { k: 'project', icon: 'folder', label: '项目' },
    { k: 'tasks', icon: 'task', label: '任务' },
    { k: 'apps', icon: 'apps', label: '应用' },
    { k: 'kb', icon: 'book', label: '知识库' },
    { k: 'messages', icon: 'bell', label: '消息', badge: unread },
  ];
  return `<aside class="rail">
    <div class="rail-logo">P</div>
    <nav class="rail-nav">
      ${items.map((it) => `
        <button class="rail-item ${S.view === it.k ? 'is-active' : ''}" data-act="rail" data-k="${it.k}">
          ${I(it.icon, 19)}<span>${it.label}</span>
          ${it.badge ? `<i class="rail-badge">${it.badge}</i>` : ''}
        </button>`).join('')}
    </nav>
    <div class="rail-foot">
      <button class="rail-item" data-act="guide" title="演示导览">${I('compass', 19)}<span>导览</span></button>
      <div class="rail-org" title="${esc(ORGANIZATION.name)} · 组织">${esc(ORGANIZATION.short)}</div>
    </div>
  </aside>`;
}

/* ---------- 顶部页签 ---------- */
function renderTabs() {
  return `<div class="tabbar">
    ${S.tabs.map((t) => `
      <div class="tab ${t.id === S.activeTab ? 'is-active' : ''}" draggable="true" data-act="tab" data-id="${t.id}">
        ${I(t.view === 'note' ? 'note' : t.view === 'messages' ? 'bell' : t.view === 'project' ? 'folder' : 'task', 13)}
        <span class="tab-title">${esc(t.title)}</span>
        ${S.tabs.length > 1 ? `<span class="tab-close" data-act="tab:close" data-id="${t.id}">${I('x', 11, 2.2)}</span>` : ''}
      </div>`).join('')}
  </div>`;
}

function renderBody() {
  if (S.view === 'note') return renderNotePage();
  if (S.view === 'messages') return renderMessages();
  if (S.view === 'project') return renderProjectPage();
  if (S.view === 'home' || S.view === 'apps' || S.view === 'kb') return renderStub();
  return renderSubnav() + renderTaskCenter();
}

function renderStub() {
  const map = { home: ['首页', 'home'], apps: ['应用中心', 'apps'], kb: ['知识库', 'book'] };
  const [name, icon] = map[S.view];
  return `<div class="content"><div class="empty" style="margin:auto">
    <div class="empty-icon">${I(icon, 22)}</div>
    <h3>${name}</h3>
    <p>peerup 的现有模块，本原型不展开。<br>请从左侧进入「任务」查看本次设计。</p>
    <button class="btn primary sm" style="margin-top:14px" data-act="rail" data-k="tasks">前往任务</button>
  </div></div>`;
}

/* ---------- 二级导航 ---------- */
function renderSubnav() {
  const cnt = (fn) => TASKS.filter((t) => !t.deleted && fn(t)).length;
  const navItem = (kind, key, label, icon, count, danger) => `
    <button class="nav-item ${S.nav.kind === kind && S.nav.key === key ? 'is-active' : ''}"
            data-act="nav" data-kind="${kind}" data-key="${key}">
      ${icon}<span class="nav-label">${label}</span>
      ${count ? `<span class="nav-count ${danger ? 'is-danger' : ''}">${count}</span>` : ''}
    </button>`;

  const overdueCount = cnt((t) => isOverdue(t));

  return `<aside class="subnav">
    <div class="subnav-head"><h1>任务</h1>
      <button class="icon-btn" data-act="search:focus" title="搜索">${I('search', 15)}</button>
    </div>
    <button class="btn-new" data-act="task:new">${I('plus', 15, 2)}新建任务</button>
    <div class="subnav-scroll">
      ${Object.entries(SMART).map(([k, v]) =>
        navItem('smart', k, v.label, I(v.icon, 15), cnt(v.test), k === 'today' && overdueCount > 0)
      ).join('')}

      <div class="nav-group-label">个人</div>
      ${navItem('personal', 'my', '我的待办', I('inbox', 15),
        cnt((t) => t.projectId === null && t.assignee === ME && !isClosed(t) && !t.source.external))}

      <div class="nav-group-label">项目</div>
      ${Object.values(PROJECTS).map((p) => `
        <button class="nav-item ${S.nav.kind === 'project' && S.nav.key === p.id ? 'is-active' : ''}"
                data-act="nav" data-kind="project" data-key="${p.id}">
          <span class="proj-dot" style="background:${p.color}"></span>
          <span class="nav-label">${esc(p.name)}</span>
          <span class="nav-count">${cnt((t) => t.projectId === p.id && !isClosed(t))}</span>
        </button>`).join('')}

      <div class="nav-group-label">其他</div>
      ${navItem('trash', 'trash', '回收站', I('trash', 15), TASKS.filter((t) => t.deleted).length)}
    </div>
  </aside>`;
}

/* ---------- 任务中心 ---------- */
function navTitle() {
  const n = S.nav;
  if (n.kind === 'smart') return SMART[n.key].label;
  if (n.kind === 'personal') return '我的待办';
  if (n.kind === 'project') return PROJECTS[n.key].name;
  return '回收站';
}
function navSub() {
  const n = S.nav;
  if (n.kind === 'personal') return '无项目归属，仅自己可见';
  if (n.kind === 'project') {
    const p = PROJECTS[n.key];
    const all = TASKS.filter((t) => t.projectId === p.id && !t.deleted && !t.parentId);
    const done = all.filter((t) => t.status === '已完成').length;
    return `${p.members.length} 位成员 · 已完成 ${done}/${all.length}`;
  }
  if (n.kind === 'trash') return '删除的任务保留 30 天，与平台回收站策略一致';
  const map = {
    today: '今天到期与已逾期的任务',
    next7: '未来七天内到期',
    mine: '我是负责人的未完成任务',
    assigned: '我创建并指派给他人的任务',
    created: '我创建的未完成任务',
    following: '我关注的任务，有变更会收到通知',
    done: '全部已完成的任务',
  };
  return map[n.key] || '';
}

function renderTaskCenter() {
  const list = visibleTasks();
  const groups = S.groupBy === 'none' ? [['', sortList(list)]] : groupTasks(list).map(([k, v]) => [k, sortList(v)]);
  const GB = { due: '截止时间', assignee: '负责人', project: '项目', source: '来源', status: '状态', none: '不分组' };
  const SB = { due: '截止时间', priority: '优先级' };

  return `<div class="content">
    <div class="content-head">
      <div class="content-title-row"><span class="content-title">${esc(navTitle())}</span></div>
      <div class="content-sub">${esc(navSub())}</div>
    </div>
    <div class="toolbar">
      <button class="tool-btn" data-act="pop:group">${I('layers', 14)}分组：${GB[S.groupBy]}</button>
      <button class="tool-btn" data-act="pop:sort">${I('sort', 14)}排序：${SB[S.sortBy]}</button>
      <button class="tool-btn ${S.filterAssignee ? 'is-on' : ''}" data-act="pop:filter">${I('filter', 14)}${S.filterAssignee ? U(S.filterAssignee).name : '筛选'}</button>
      <div class="tool-sep"></div>
      <button class="tool-btn ${S.showDone ? 'is-on' : ''}" data-act="toggle:done">${I('check', 14)}显示已完成</button>
      <div class="tool-spacer"></div>
      <button class="tool-btn" data-act="im:open" title="连接飞书或企业微信">${I('msg', 14)}IM 联动</button>
      ${S.nav.kind !== 'trash' ? `<button class="tool-btn ${S.quickAdding ? 'is-on' : ''}" data-act="quick:start"
        title="只填写标题，按回车立即创建">${I('plus', 14)}快速添加</button>` : ''}
      <div class="search-box">${I('search', 14)}<input id="search" placeholder="搜索任务" value="${esc(S.search)}"></div>
    </div>
    <div class="list-scroll">
      ${S.nav.kind !== 'trash' ? renderQuickAdd() : ''}
      ${list.length === 0 ? emptyState() : groups.map(([k, v]) => renderGroup(k, v)).join('')}
    </div>
  </div>`;
}

function emptyState() {
  if (S.search) return `<div class="empty"><div class="empty-icon">${I('search', 22)}</div>
    <h3>没有匹配的任务</h3><p>试试换个关键词</p></div>`;
  return `<div class="empty"><div class="empty-icon">${I('check', 22)}</div>
    <h3>这里没有任务</h3><p>${S.nav.kind === 'trash' ? '回收站是空的' : '新建一条，或把笔记待办转为任务'}</p></div>`;
}

function renderGroup(key, list) {
  if (!list.length) return '';
  const col = S.collapsed.has(key);
  const danger = key === '已逾期';
  return `<section class="task-group">
    ${key ? `<div class="group-head ${col ? 'is-collapsed' : ''} ${danger ? 'is-overdue' : ''}" data-act="group" data-k="${esc(key)}">
      <span class="chev">${I('chevD', 13, 2.2)}</span>${esc(key)}
      <span class="group-count">${list.length}</span>
    </div>` : ''}
    ${col ? '' : list.map((t) => renderTaskRow(t)).join('')}</section>`;
}

function renderTaskRow(t, isSub = false, context = 'center') {
  const ch = kids(t.id);
  const open = S.expanded.has(t.id);
  const due = fmtDue(t.due, t.status);
  const p = t.projectId ? PROJECTS[t.projectId] : null;
  const doneKids = ch.filter((c) => c.status === '已完成').length;
  const closed = isClosed(t);
  const inNote = context === 'note';
  const hideGroupedSource = !inNote && S.view === 'tasks' && S.groupBy === 'source';
  const hideGroupedProject = !inNote && S.view === 'tasks' && S.groupBy === 'project';

  return `
  <div class="task-row ${t.status === '已完成' ? 'is-done' : ''} ${t.status === '已取消' ? 'is-cancelled' : ''}
      ${!inNote && S.sel === t.id ? 'is-selected' : ''} ${isSub ? 'is-sub' : ''} ${inNote ? 'note-task-row' : ''}"
       data-act="${inNote ? 'task:openFromNote' : 'task:open'}" data-id="${t.id}">
    ${ch.length
      ? `<button class="expand-btn ${open ? 'is-open' : ''}" data-act="task:expand" data-id="${t.id}">${I('chevR', 12, 2.4)}</button>`
      : '<span class="expand-spacer"></span>'}
    ${checkbox(t)}
    <div class="task-main">
      <div class="task-title-row">
        ${t.priority ? `<span class="prio-dot prio-${t.priority}" title="优先级 ${t.priority}"></span>` : ''}
        <span class="task-title">${esc(t.title)}</span>
        ${hideGroupedSource || inNote && t.source.kind === '笔记' && t.source.noteId === S.noteId ? '' : sourceChip(t)}
        ${p && !inNote && !hideGroupedProject && S.nav.kind !== 'project' && S.view !== 'project'
          ? `<span class="task-project"><i style="background:${p.color}"></i>${esc(p.name)}</span>` : ''}
        ${t.repeatRule ? `<span class="task-repeat" title="每周重复">${I('repeat', 11, 2)}</span>` : ''}
      </div>
      <div class="task-meta">
        ${due ? `<span class="task-meta-item ${due.tone ? 'is-' + due.tone : ''}">${I('clock', 12)}${due.text}</span>` : ''}
        ${ch.length ? `<span class="subtask-bar">${I('split', 12)}${doneKids}/${ch.length}
          <span class="bar"><i style="width:${(doneKids / ch.length) * 100}%"></i></span></span>` : ''}
        ${t.comments.length ? `<span class="task-meta-item">${I('msg', 12)}${t.comments.length}</span>` : ''}
        ${t.links.length ? `<span class="task-meta-item">${I('link', 12)}${t.links.length}</span>` : ''}
        ${t.status === '进行中' && !isSub ? '<span class="task-status">进行中</span>' : ''}
      </div>
    </div>
    <div class="task-right">
      <div class="row-actions">
        ${!closed && !t.source.external ? `<button class="icon-btn" data-act="task:split" data-id="${t.id}" title="拆分给多人">${I('split', 14)}</button>` : ''}
        <button class="icon-btn" data-act="task:menu" data-id="${t.id}" title="更多">${I('more', 14)}</button>
      </div>
      ${avatar(t.assignee)}
    </div>
  </div>
  ${open ? ch.map((c) => renderTaskRow(c, true, context)).join('') : ''}`;
}

function checkbox(t) {
  if (t.source.external) {
    return `<button class="cbox is-locked" data-act="task:extdone" data-id="${t.id}"
      title="状态由「${esc(t.source.label)}」维护">${I('ext', 10, 2.4)}</button>`;
  }
  const cls = t.status === '已完成' ? 'is-done' : t.status === '进行中' ? 'is-doing' : t.status === '已取消' ? 'is-cancelled' : '';
  return `<button class="cbox ${cls}" data-act="task:toggle" data-id="${t.id}">
    ${t.status === '已完成' ? I('check', 11, 3) : t.status === '已取消' ? I('x', 10, 2.6) : ''}</button>`;
}

function sourceChip(t) {
  const s = t.source;
  if (s.kind === '手动') return '';
  const map = {
    '笔记': ['note', 'note', s.label],
    'Copilot': ['ai', 'ai', 'Copilot'],
    'Agent': ['ai', 'bot', s.label],
    '工作流': ['flow', 'zap', s.label],
    'IM': ['im', 'msg', s.label],
    '外部': ['external', 'ticket', s.label + (s.ref ? ' ' + s.ref : '')],
  };
  const [cls, icon, label] = map[s.kind] || ['', 'link', s.kind];
  return `<button class="chip-src ${cls}" data-act="src:open" data-id="${t.id}" title="来源：${esc(label)}">
    ${I(icon, 11)}${esc(label.length > 14 ? label.slice(0, 13) + '…' : label)}</button>`;
}

function renderQuickAdd() {
  if (!S.quickAdding) return '';
  return `<div id="quickAdd" class="quick-add-slot">
    <div class="quick-add-input"><span class="expand-spacer"></span>
      <span class="cbox"></span><input id="qa" placeholder="输入标题后回车创建，Esc 取消"></div>
  </div>`;
}

/* ============================================================
   任务详情抽屉
   ============================================================ */

function renderDrawer(t) {
  if (!t) return '';
  const due = fmtDue(t.due, t.status);
  const ch = kids(t.id);
  const p = t.projectId ? PROJECTS[t.projectId] : null;
  const parent = t.parentId ? getTask(t.parentId) : null;
  const ext = t.source.external;

  return `<aside class="drawer">
    <div class="drawer-head">
      ${parent ? `<button class="tool-btn" data-act="task:open" data-id="${parent.id}">${I('chevR', 12)}<span style="max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(parent.title)}</span></button>`
               : `<span class="chip">${p ? esc(p.name) : '我的待办'}</span>`}
      <div class="tool-spacer"></div>
      ${S.view === 'note' ? `<button class="tool-btn" data-act="task:openInCenter" data-id="${t.id}" title="在任务中心打开">
        ${I('task', 13)}<span>在任务中心打开</span></button>` : ''}
      <button class="icon-btn" data-act="task:copy" title="复制链接">${I('link', 15)}</button>
      <button class="icon-btn" data-act="task:menu" data-id="${t.id}" title="更多">${I('more', 15)}</button>
      <button class="icon-btn" data-act="drawer:close" title="关闭">${I('x', 15)}</button>
    </div>
    <div class="drawer-scroll">
      <div class="drawer-title-row">
        ${checkbox(t)}
        <div class="drawer-title ${t.status === '已完成' ? 'is-done' : ''}" contenteditable
             data-edit="title" data-id="${t.id}">${esc(t.title)}</div>
      </div>

      ${ext ? `<div class="banner info">${I('info', 14)}<div>
        这条任务由 <b>${esc(t.source.label)}</b> 投影而来（${esc(t.source.ref || '')}），
        在任务中心<b>只读</b>。点击完成会跳回该系统，状态权威留在源系统。
        <a href="#" data-act="src:open" data-id="${t.id}">前往处理 →</a></div></div>` : ''}

      ${t.source.kind === '笔记' ? `<div class="banner brand">${I('note', 14)}<div>
        ${String(t.source.blockId || '').startsWith('selection:')
          ? `由笔记《${esc(NOTES[t.source.noteId].title)}》中的选中正文创建，原文保留并在段落下方插入任务行。`
          : `由笔记《${esc(NOTES[t.source.noteId].title)}》中的笔记待办转为任务，勾选状态<b>双向同步</b>。`}
        <a href="#" data-act="note:goto" data-note="${t.source.noteId}">打开笔记 →</a></div></div>` : ''}

      ${t.source.kind === 'Agent' ? `<div class="banner brand">${I('bot', 14)}<div>
        由 <b>${esc(t.source.label)}</b> 的行动项落地而来，已经过你确认。</div></div>` : ''}

      ${t.source.kind === '工作流' ? `<div class="banner warn">${I('zap', 14)}<div>
        <b>${esc(t.source.label)}</b> 的人工任务节点，流程正在此处挂起，完成后自动继续。</div></div>` : ''}

      ${t.source.kind === 'IM' ? `<div class="banner info">${I('msg', 14)}<div>
        由 ${avatar(t.source.sender, 'sm')}<b>${esc(U(t.source.sender).name)}</b> 在
        <b>${esc(t.source.label)} · ${esc(t.source.chatName)}</b> 中的消息创建。任务状态由 peerup 维护。
        <a href="#" data-act="im:goto" data-id="${t.id}">打开原消息 →</a>
        <div class="source-quote">${esc(t.source.excerpt)}</div></div></div>` : ''}

      <div class="props">
        <div class="prop"><div class="prop-key">${I('target', 13)}状态</div><div class="prop-val">
          <button class="status-pill status-${t.status}" data-act="pop:status" data-id="${t.id}" ${ext ? 'disabled' : ''}>
            ${t.status}${t.completedAt ? ` · ${fmtTime(t.completedAt)}` : ''}</button></div></div>

        <div class="prop"><div class="prop-key">${I('user', 13)}负责人</div><div class="prop-val">
          <button class="prop-btn" data-act="pop:assignee" data-id="${t.id}">
            ${avatar(t.assignee, 'sm')}${t.assignee ? esc(U(t.assignee).name) : '未指派'}</button>
          ${!ext ? `<button class="btn ghost sm" data-act="task:split" data-id="${t.id}">${I('split', 12)}拆分给多人</button>` : ''}
        </div></div>

        <div class="prop"><div class="prop-key">${I('cal', 13)}截止</div><div class="prop-val">
          <button class="prop-btn ${due && due.tone ? 'is-' + due.tone : ''} ${due ? '' : 'placeholder'}"
                  data-act="pop:due" data-id="${t.id}">
            ${due ? esc(due.text) + (t.due.isAllDay ? '<span class="muted" style="font-size:11px;margin-left:4px">全天</span>' : '') : '设置截止时间'}</button>
          ${t.repeatRule ? '<span class="chip brand">每周重复</span>' : ''}
        </div></div>

        <div class="prop"><div class="prop-key">${I('flag', 13)}优先级</div><div class="prop-val">
          <button class="prop-btn ${t.priority ? '' : 'placeholder'}" data-act="pop:prio" data-id="${t.id}">
            ${t.priority ? `<span class="prio-dot prio-${t.priority}"></span>${t.priority}` : '无'}</button></div></div>

        <div class="prop"><div class="prop-key">${I('bell', 13)}提醒</div><div class="prop-val">
          <button class="prop-btn ${t.reminder ? '' : 'placeholder'}" data-act="pop:remind" data-id="${t.id}">
            ${t.reminder ? `截止前 ${t.reminder.beforeMinutes >= 1440 ? t.reminder.beforeMinutes / 1440 + ' 天' : t.reminder.beforeMinutes + ' 分钟'}` : '不提醒'}</button>
          ${t.reminder ? `<span class="chip">${t.reminder.channels.join(' · ')}</span>` : ''}
        </div></div>

        <div class="prop"><div class="prop-key">${I('users', 13)}参与</div><div class="prop-val">
          ${(t.followers || []).length ? `<div class="avatar-stack">${t.followers.map((f) => avatar(f, 'sm')).join('')}</div>
            <span class="muted" style="font-size:11.5px">${t.followers.length} 位关注人</span>` : ''}
          <button class="prop-btn placeholder" data-act="pop:follower" data-id="${t.id}">${I('plus', 12)}添加关注人</button>
        </div></div>

        ${!ext ? `<div class="prop"><div class="prop-key">${I('link', 13)}可见性</div><div class="prop-val">
          <span class="muted" style="font-size:12px">
            ${p ? `继承项目「${esc(p.name)}」的 ${p.members.length} 位成员` : '仅自己可见'}
            ${t.collaborators.length ? ` + ${t.collaborators.length} 位追加协作者` : ''}</span>
          <button class="btn ghost sm" data-act="pop:collab" data-id="${t.id}">${I('plus', 12)}追加</button>
        </div></div>` : ''}
      </div>

      <div class="desc-box ${t.desc ? '' : 'placeholder'}" contenteditable data-edit="desc" data-id="${t.id}"
        >${t.desc ? esc(t.desc) : '添加描述…'}</div>

      <div class="section">
        <div class="section-head"><h4>子任务 ${ch.length ? `<span class="muted">${ch.filter((c) => c.status === '已完成').length}/${ch.length}</span>` : ''}</h4>
          <div class="tool-spacer"></div>
          ${ext ? '<span class="muted" style="font-size:11.5px">只读</span>' : `
            <button class="btn ghost sm" data-act="ai:breakdown" data-id="${t.id}">${I('ai', 12)}AI 拆解</button>
            <button class="btn ghost sm" data-act="sub:add" data-id="${t.id}">${I('plus', 12)}添加</button>`}
        </div>
        ${ch.map((c) => `<div class="sub-row ${c.status === '已完成' ? 'is-done' : ''}" data-act="task:open" data-id="${c.id}">
          ${checkbox(c)}<span class="t">${esc(c.title)}</span>
          ${c.due ? `<span class="chip ${fmtDue(c.due, c.status).tone === 'danger' ? 'danger' : ''}">${esc(fmtDue(c.due, c.status).text)}</span>` : ''}
          ${avatar(c.assignee, 'sm')}
        </div>`).join('')}
        ${!ch.length ? `<div class="muted" style="font-size:12.5px;padding:4px 6px">${ext ? '子任务需要在源系统里维护。' : '还没有子任务。复杂的事拆开更容易推进。'}</div>` : ''}
        <div id="subAdd"></div>
      </div>

      <div class="section">
        <div class="section-head"><h4>关联笔记</h4><div class="tool-spacer"></div>
          ${ext ? '' : `<button class="btn ghost sm" data-act="link:add" data-id="${t.id}">${I('plus', 12)}关联</button>`}</div>
        ${t.links.map((l) => `<button class="link-card" data-act="note:goto" data-note="${l.noteId}">
          <span class="ic">${I('note', 14)}</span>
          <span class="tx"><b>${esc(NOTES[l.noteId].title)}</b><span>${esc(l.kind)}</span></span>
          ${I('chevR', 13)}</button>`).join('')}
        ${!t.links.length ? `<div class="muted" style="font-size:12.5px;padding:4px 6px">${ext ? '外部投影任务不在这里维护关联。' : '可关联一篇笔记作为执行依据或产出物。'}</div>` : ''}
      </div>

      <div class="section">
        <div class="section-head"><h4>评论 ${t.comments.length ? `<span class="muted">${t.comments.length}</span>` : ''}</h4></div>
        ${t.comments.map((c) => `<div class="comment">${avatar(c.by, 'sm')}
          <div class="comment-body">
            <div class="comment-head"><b>${esc(U(c.by).name)}</b><time>${fmtTime(c.at)}</time></div>
            <div class="comment-text">${esc(c.text)}</div>
          </div></div>`).join('')}
        <div class="comment-input">${avatar(ME, 'sm')}
          <textarea id="cmt" rows="1" placeholder="写下评论，用 @ 提到同事…"></textarea>
          <button class="btn primary sm" data-act="cmt:send" data-id="${t.id}">发送</button>
        </div>
      </div>

      <div class="section">
        <div class="section-head"><h4>动态</h4></div>
        <div class="activity"><span class="dot"></span><div><b>${esc(U(t.creator).name)}</b> 创建了任务 · ${t.source.kind === '手动' ? '手动创建' : '来自' + esc(t.source.label || t.source.kind)}</div></div>
        ${(t.activity || []).map((a) => `<div class="activity"><span class="dot"></span><div>${a}</div></div>`).join('')}
        ${t.completedAt ? `<div class="activity"><span class="dot"></span><div><b>${esc(U(t.assignee).name)}</b> 完成了任务 · ${fmtTime(t.completedAt)}</div></div>` : ''}
      </div>
    </div>
  </aside>`;
}

function renderTaskDraft() {
  const d = S.taskDraft;
  if (!d) return '';
  const n = d.noteId ? NOTES[d.noteId] : null;
  const p = d.projectId ? PROJECTS[d.projectId] : null;
  const fixedProject = d.mode !== 'create' && d.mode !== 'fromIM';
  const users = fixedProject && p ? p.members : Object.keys(USERS);
  const heading = d.mode === 'convertTodo' ? '将笔记待办转为任务'
    : d.mode === 'fromSelection' ? '从选中正文创建任务'
      : d.mode === 'fromIM' ? `从${d.imMessage.label}创建任务` : '新建任务';
  const guidance = d.mode === 'convertTodo'
    ? '确认后，普通笔记待办会替换为任务行。取消不会改变原待办。'
    : d.mode === 'fromSelection'
      ? '确认后才会创建任务；原文保留，任务行插入所选段落下方。取消不会产生任何数据。'
      : d.mode === 'fromIM'
        ? '消息内容只用于生成草稿；确认后创建 peerup 原生任务，并保留原消息跳转。'
      : '填写任务信息，点击「创建任务」后才会写入任务中心。';
  return `<aside class="drawer draft-drawer">
    <div class="drawer-head">
      <span class="chip brand">${I('task', 11)}${heading}</span>
      <div class="tool-spacer"></div>
      <button class="icon-btn" data-act="draft:cancel" title="关闭">${I('x', 15)}</button>
    </div>
    <div class="drawer-scroll">
      <div class="banner info" style="margin-bottom:18px">${I('info', 14)}<div>
        ${guidance}</div></div>

      <div class="field"><label>标题</label>
        <input type="text" id="draftTitle" value="${esc(d.title || '')}" placeholder="要完成什么？"></div>
      <div class="field"><label>描述</label>
        <textarea id="draftDesc" placeholder="补充背景、验收标准…">${esc(d.desc || '')}</textarea></div>

      <div class="field"><label>负责人</label>
        <select id="draftUser"><option value="">未指派</option>${users.map((u) =>
          `<option value="${u}" ${d.assignee === u ? 'selected' : ''}>${esc(U(u).name)} · ${esc(U(u).title)}</option>`).join('')}</select></div>

      <div style="display:flex;gap:10px">
        <div class="field" style="flex:1"><label>截止时间</label>
          <select id="draftDue"><option value="" ${d.dueOffset == null ? 'selected' : ''}>无</option>
            <option value="0" ${d.dueOffset === 0 ? 'selected' : ''}>今天</option>
            <option value="1" ${d.dueOffset === 1 ? 'selected' : ''}>明天</option>
            <option value="3" ${d.dueOffset === 3 ? 'selected' : ''}>三天后</option>
            <option value="5" ${d.dueOffset === 5 ? 'selected' : ''}>五天后</option>
            <option value="7" ${d.dueOffset === 7 ? 'selected' : ''}>一周后</option></select></div>
        <div class="field" style="flex:1"><label>优先级</label>
          <select id="draftPrio"><option value="" ${!d.priority ? 'selected' : ''}>无</option>
            <option value="高" ${d.priority === '高' ? 'selected' : ''}>高</option>
            <option value="中" ${d.priority === '中' ? 'selected' : ''}>中</option>
            <option value="低" ${d.priority === '低' ? 'selected' : ''}>低</option></select></div>
      </div>

      <div class="field"><label>项目</label>
        ${fixedProject ? `<div class="draft-readonly"><span class="proj-dot" style="background:${p.color}"></span>
          <span><b>${esc(p.name)}</b><small>继承笔记所在项目，不可更改</small></span></div>`
          : `<select id="draftProject">${Object.values(PROJECTS).map((x) =>
              `<option value="${x.id}" ${x.id === d.projectId ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}
              <option value="" ${!d.projectId ? 'selected' : ''}>我的待办（仅自己可见）</option></select>`}</div>
      ${n ? `<div class="field"><label>执行依据</label>
        <div class="draft-readonly">${I('note', 15)}
          <span><b>${esc(n.title)}</b><small>${d.mode === 'convertTodo' ? '来自当前笔记待办' : '来自当前选中的正文'}</small></span></div></div>` : ''}
      ${d.imMessage ? `<div class="field"><label>消息来源</label>
        <div class="draft-readonly">${I('msg', 15)}
          <span><b>${esc(d.imMessage.label)} · ${esc(d.imMessage.chatName)}</b>
          <small>${esc(U(d.imMessage.sender).name)} 发送 · 创建后保留原消息链接</small></span></div></div>` : ''}
      ${d.sourceText ? `<div class="field"><label>${d.mode === 'convertTodo' ? '笔记待办' : d.mode === 'fromIM' ? '原消息' : '选中的正文'}</label>
        <blockquote class="draft-quote">${esc(d.sourceText)}</blockquote></div>` : ''}
    </div>
    <div class="drawer-draft-foot">
      <button class="btn" data-act="draft:cancel">取消</button>
      <button class="btn primary" data-act="draft:create">${I('plus', 12)}${d.mode === 'convertTodo' ? '转为任务' : '创建任务'}</button>
    </div>
  </aside>`;
}

/* ============================================================
   笔记页
   ============================================================ */

function renderNotePage() {
  const n = NOTES[S.noteId];
  return `<div class="content"><div class="note-page"><div class="note-wrap" id="noteWrap">
    <div class="note-title">${esc(n.title)}</div>
    <div class="note-info">${avatar(n.author, 'sm')} ${esc(U(n.author).name)} · 更新于 ${fmtTime(n.updatedAt)}
      · <span class="note-project"><i style="background:${PROJECTS[n.projectId].color}"></i>${esc(PROJECTS[n.projectId].name)}</span></div>

    ${n.blocks.map((b, i) => renderNoteBlock(b, i)).join('')}
  </div></div></div>`;
}

function renderNoteBlock(b, blockIndex) {
  if (b.type === 'p') return `<p class="note-p" data-sel="1" data-block-index="${blockIndex}">${esc(b.text)}</p>`;
  if (b.type === 'h2') return `<h2 class="note-h2">${esc(b.text)}</h2>`;

  if (b.type === 'taskcard') {
    const t = getTask(b.taskId); if (!t) return '';
    return renderNoteTaskRef(t);
  }

  if (b.type === 'todo') {
    const t = b.taskId ? getTask(b.taskId) : null;
    if (t) return renderNoteTaskRef(t);
    const done = b.done;
    return `<div class="note-block ${done ? 'is-done' : ''}">
      <span class="expand-spacer"></span>
      <button class="cbox ${done ? 'is-done' : ''}" data-act="note:toggle" data-b="${b.id}">${done ? I('check', 11, 3) : ''}</button>
      <div class="txt">${esc(b.text)}</div>
      <div class="note-block-actions">
        <button class="btn-promote" data-act="note:promote" data-b="${b.id}">${I('task', 11, 2.2)}转为任务</button>
      </div>
    </div>`;
  }
  return '';
}

function renderNoteTaskRef(t) {
  return renderTaskRow(t, false, 'note');
}

/* ============================================================
   消息中心
   ============================================================ */

function renderMessages() {
  const KIND = {
    提及: ['msg', 'brand'], 审批: ['zap', 'warn'], 逾期: ['alert', 'danger'],
    完成: ['check', 'success'], 指派: ['user', 'info'],
  };
  return `<div class="content">
    <div class="content-head">
      <div class="content-title-row"><span class="content-title">消息中心</span></div>
      <div class="content-sub">任务相关的通知以可操作卡片呈现，无需跳转即可处理——沿用 peerup 现有审批卡片的范式</div>
    </div>
    <div class="list-scroll"><div class="msg-list">
      ${MESSAGES.map((m) => {
        const t = getTask(m.taskId);
        const [icon, tone] = KIND[m.kind];
        if (!t) return '';
        return `<div class="msg-card ${m.unread ? 'unread' : ''}">
          <div class="msg-head">
            <span class="chip ${tone}">${I(icon, 11)}${m.kind}</span>
            ${m.by ? `${avatar(m.by, 'sm')}<b>${esc(U(m.by).name)}</b>` : '<b>系统提醒</b>'}
            <time>${fmtTime(m.at)}</time>
          </div>
          <div class="msg-body">${esc(m.text)}<br><span class="t">${esc(t.title)}</span></div>
          <div class="msg-actions">
            <button class="btn sm" data-act="msg:open" data-id="${t.id}">${I('ext', 12)}查看任务</button>
            ${m.kind === '审批' ? `<button class="btn primary sm" data-act="msg:done" data-id="${t.id}" data-m="${m.id}">${I('check', 12)}签字并完成</button>`
              : !isClosed(t) && !t.source.external ? `<button class="btn sm" data-act="msg:done" data-id="${t.id}" data-m="${m.id}">${I('check', 12)}标记完成</button>` : ''}
            ${m.kind === '提及' ? `<button class="btn sm" data-act="msg:reply" data-id="${t.id}" data-m="${m.id}">${I('msg', 12)}回复</button>` : ''}
          </div>
        </div>`;
      }).join('')}
    </div></div>
  </div>`;
}

/* ============================================================
   项目页
   ============================================================ */

function renderProjectPage() {
  const p = PROJECTS[S.projPage];
  const all = TASKS.filter((t) => t.projectId === p.id && !t.deleted && !t.parentId);
  const done = all.filter((t) => t.status === '已完成').length;
  const over = all.filter(isOverdue).length;
  const doing = all.filter((t) => t.status === '进行中').length;
  const pct = all.length ? Math.round((done / all.length) * 100) : 0;

  return `<div class="content">
    <div class="proj-head">
      <div class="proj-title-row">
        <div class="proj-icon" style="background:${p.color}">${esc(p.name[0])}</div>
        <div><div class="content-title">${esc(p.name)}</div>
          <div class="content-sub" style="margin:0">${p.members.length} 位成员 · ${all.length} 条任务</div></div>
        <div class="tool-spacer" style="flex:1"></div>
        <div class="avatar-stack">${p.members.map((m) => avatar(m)).join('')}</div>
      </div>
    </div>
    <div class="proj-tabs">
      ${['概览', '文件', '任务', '成员', '设置'].map((x) => `<button class="proj-tab ${x === '任务' ? 'is-active' : ''}">${x}</button>`).join('')}
    </div>
    <div class="stat-row">
      <div class="stat"><div class="k">总任务</div><div class="v">${all.length}</div></div>
      <div class="stat"><div class="k">进行中</div><div class="v">${doing}</div></div>
      <div class="stat"><div class="k">已逾期</div><div class="v ${over ? 'danger' : ''}">${over}</div></div>
      <div class="stat"><div class="k">完成率</div><div class="v success">${pct}%</div>
        <div class="progress-track"><i style="width:${pct}%"></i></div></div>
    </div>
    <div class="list-scroll" style="padding-top:8px">
      ${sortList(all.filter((t) => S.showDone || !isClosed(t))).map((t) => renderTaskRow(t)).join('')}
    </div>
  </div>`;
}

/* ============================================================
   浮层：Copilot / 弹出层 / 模态 / Toast
   ============================================================ */

function renderFloat() {
  let h = '';
  // 抽屉打开时把 Copilot 让到抽屉左侧，避免遮挡详情内容
  const hasDrawer = S.taskDraft || S.sel;
  const off = hasDrawer ? 476 : 20;
  h += S.copilot
    ? renderCopilot(off - 4)
    : `<button class="copilot-fab" data-act="cp:open" title="Copilot" style="right:${off}px">${I('ai', 20)}</button>`;
  h += S.modal || '';
  h += `<div class="toasts">${S.toasts.map((t) => `<div class="toast" data-t="${t.id}">${I(t.icon || 'check', 14)}
    <span>${t.text}</span>${t.undo ? `<button data-act="toast:undo" data-id="${t.id}">撤销</button>` : ''}</div>`).join('')}</div>`;
  $('#float').innerHTML = h;
  if (S.pop) mountPop();
}

function renderCopilot(right = 16) {
  return `<div class="copilot" style="right:${right}px">
    <div class="copilot-head"><span class="cp-avatar">${I('ai', 13)}</span><b>Peerup Copilot</b>
      <button class="icon-btn" data-act="cp:close">${I('x', 15)}</button></div>
    <div class="copilot-body" id="cpBody">
      ${S.cpMsgs.length === 0 ? `
        <div class="cp-msg"><span class="cp-avatar">${I('ai', 13)}</span>
          <div class="cp-bubble">我可以帮你创建任务、拆解复杂任务，或者查一查你手上有哪些待办。<br>
          试试直接用一句话描述要做的事。</div></div>` : ''}
      ${S.cpMsgs.map(renderCpMsg).join('')}
      ${S.cpBusy ? `<div class="cp-msg"><span class="cp-avatar">${I('ai', 13)}</span>
        <div class="cp-bubble"><span class="typing"><i></i><i></i><i></i></span></div></div>` : ''}
    </div>
    <div class="copilot-foot">
      <div class="cp-suggest">
        <button class="cp-chip" data-act="cp:fill" data-q="下周三前让${esc(USERS.u3.name)}完成 LX32 时序签核报告，优先级高">建一条任务</button>
        <button class="cp-chip" data-act="cp:fill" data-q="拆解「撰写 LX32 对外技术口径」">拆解任务</button>
        <button class="cp-chip" data-act="cp:fill" data-q="我这周有哪些要紧的事">查我的待办</button>
      </div>
      <div class="cp-input">
        <textarea id="cpInput" rows="1" placeholder="描述一件要做的事…"></textarea>
        <button class="cp-send" data-act="cp:send">${I('send', 13)}</button>
      </div>
    </div>
  </div>`;
}

function renderCpMsg(m) {
  if (m.role === 'me') return `<div class="cp-msg me"><span class="cp-avatar" style="background:${U(ME).color}">${esc(userMark(U(ME)))}</span>
    <div class="cp-bubble">${esc(m.text)}</div></div>`;

  let extra = '';
  if (m.draft) {
    const d = m.draft;
    extra = `<div class="cp-card">
      <div class="cp-card-head">${I('ai', 12)}任务草稿${m.settled ? ' · 已' + m.settled : ''}</div>
      <div class="cp-card-body">
        <div class="cp-draft-row"><span class="k">标题</span><span class="v"><b>${esc(d.title)}</b></span></div>
        <div class="cp-draft-row"><span class="k">负责人</span><span class="v">${d.assignee ? esc(U(d.assignee).name) : '未指派'}</span></div>
        <div class="cp-draft-row"><span class="k">截止</span><span class="v">${d.due ? esc(fmtDue(d.due, '待办').text) : '无'}</span></div>
        <div class="cp-draft-row"><span class="k">项目</span><span class="v">${d.projectId ? esc(PROJECTS[d.projectId].name) : '我的待办'}</span></div>
        <div class="cp-draft-row"><span class="k">优先级</span><span class="v">${d.priority || '无'}</span></div>
      </div>
      ${m.settled ? '' : `<div class="cp-card-foot">
        <button class="btn primary sm" data-act="cp:accept" data-id="${m.id}">${I('check', 12)}完成</button>
        <button class="btn sm" data-act="cp:redo" data-id="${m.id}">重写</button>
        <button class="btn ghost sm" data-act="cp:drop" data-id="${m.id}">放弃</button>
      </div>`}
    </div>`;
  }

  if (m.breakdown) {
    extra = `<div class="cp-card">
      <div class="cp-card-head">${I('split', 12)}拆解建议${m.settled ? ' · 已' + m.settled : ''}</div>
      <div class="cp-card-body">
        ${m.breakdown.map((b, i) => `<label class="check-row ${b.on ? 'is-on' : ''}" data-act="cp:pick" data-id="${m.id}" data-i="${i}">
          <span class="cbox ${b.on ? 'is-done' : ''}" style="margin-top:1px">${b.on ? I('check', 11, 3) : ''}</span>
          <span class="tx"><b>${esc(b.title)}</b><span>${esc(b.hint)}</span></span></label>`).join('')}
      </div>
      ${m.settled ? '' : `<div class="cp-card-foot">
        <button class="btn primary sm" data-act="cp:acceptSubs" data-id="${m.id}">${I('check', 12)}采纳选中项</button>
        <button class="btn ghost sm" data-act="cp:drop" data-id="${m.id}">放弃</button>
      </div>`}
    </div>`;
  }

  if (m.list) {
    extra = `<div class="cp-card"><div class="cp-card-body" style="padding:6px 8px">
      ${m.list.map((id) => { const t = getTask(id); if (!t) return ''; const d = fmtDue(t.due, t.status);
        return `<div class="sub-row" data-act="cp:goto" data-id="${t.id}">
          <span class="prio-dot prio-${t.priority || '低'}"></span><span class="t">${esc(t.title)}</span>
          ${d ? `<span class="chip ${d.tone === 'danger' ? 'danger' : d.tone === 'warn' ? 'warn' : ''}">${d.text}</span>` : ''}</div>`;
      }).join('')}
    </div></div>`;
  }

  return `<div class="cp-msg"><span class="cp-avatar">${I('ai', 13)}</span>
    <div style="min-width:0"><div class="cp-bubble">${m.text}</div>${extra}</div></div>`;
}

/* ---------- Toast ---------- */
function toast(text, opts = {}) {
  const t = { id: uid('to'), text, ...opts };
  S.toasts.push(t);
  renderFloat();
  setTimeout(() => {
    const el = document.querySelector(`[data-t="${t.id}"]`);
    if (el) el.classList.add('out');
    setTimeout(() => { S.toasts = S.toasts.filter((x) => x.id !== t.id); renderFloat(); }, 200);
  }, opts.undo ? 5000 : 2600);
}

/* ---------- 弹出层 ---------- */
function openPop(anchor, html, opts = {}) {
  const r = anchor.getBoundingClientRect();
  S.pop = { html, x: opts.right ? r.right : r.left, y: r.bottom + 5, right: opts.right, w: opts.w };
  renderFloat();
}
function closePop() { if (S.pop) { S.pop = null; renderFloat(); } }

function mountPop() {
  const d = document.createElement('div');
  d.className = 'pop';
  d.innerHTML = S.pop.html;
  if (S.pop.w) d.style.width = S.pop.w + 'px';
  d.style.visibility = 'hidden';
  $('#float').appendChild(d);
  const r = d.getBoundingClientRect();
  let x = S.pop.right ? S.pop.x - r.width : S.pop.x;
  let y = S.pop.y;
  x = Math.max(8, Math.min(x, innerWidth - r.width - 8));
  if (y + r.height > innerHeight - 8) y = Math.max(8, innerHeight - r.height - 8);
  d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.visibility = '';
  const inp = d.querySelector('input'); if (inp) inp.focus();
}

const popItem = (act, id, extra, label, on, icon) =>
  `<button class="pop-item ${on ? 'is-on' : ''}" data-act="${act}" data-id="${id || ''}" ${extra || ''}>
    ${icon || ''}<span>${label}</span>${on ? `<span class="tool-spacer"></span>${I('check', 13)}` : ''}</button>`;

/* ---------- 模态 ---------- */
function openModal(html) { S.modal = `<div class="overlay" data-act="modal:bg"><div class="modal" data-stop="1">${html}</div></div>`; renderFloat(); }
function closeModal() { S.modal = null; renderFloat(); }

/* ============================================================
   动作
   ============================================================ */

function openTaskTab(id) { S.view = 'tasks'; S.sel = id; syncTab(); render(); }

function syncTab() {
  const t = S.tabs.find((x) => x.id === S.activeTab);
  if (!t) return;
  t.view = S.view;
  t.title = S.view === 'note' ? NOTES[S.noteId].title
    : S.view === 'messages' ? '消息中心'
    : S.view === 'project' ? PROJECTS[S.projPage].name
    : S.view === 'tasks' ? '任务' : { home: '首页', apps: '应用中心', kb: '知识库' }[S.view];
  if (S.view === 'note') t.noteId = S.noteId;
}

function setStatus(t, st) {
  const was = t.status;
  t.status = st;
  if (st === '已完成' && !t.completedAt) t.completedAt = Date.now();
  if (st !== '已完成') t.completedAt = null;
  return was;
}

const A = {
  rail: (el) => { S.view = el.dataset.k; if (S.view === 'project') S.projPage = S.projPage || 'p1'; S.sel = null; syncTab(); render(); },

  'im:open': () => openModal(`
    <div class="modal-head">${I('msg', 17)}<h3>IM 联动</h3>
      <button class="icon-btn" data-act="modal:close">${I('x', 15)}</button></div>
    <div class="modal-body">
      <div class="im-connections">
        ${[['飞', '飞书'], ['企', '企业微信']].map(([mark, name]) => `<div class="im-connection">
          <span class="im-mark">${mark}</span><span class="tx"><b>${name}</b><small>砺芯半导体</small></span>
          <span class="im-state">已连接</span></div>`).join('')}
      </div>
      <div class="im-section-title">消息转任务</div>
      ${Object.entries(IM_SAMPLES).map(([key, m]) => `<div class="im-message">
        <div class="im-message-head">${avatar(m.sender, 'sm')}<b>${esc(U(m.sender).name)}</b>
          <span>${esc(m.label)} · ${esc(m.chatName)}</span></div>
        <div class="im-message-body">${esc(m.excerpt)}</div>
        <div class="im-message-foot"><span>建议：${esc(m.title)}</span>
          <button class="btn sm" data-act="im:toTask" data-provider="${key}">${I('task', 12)}转为任务</button></div>
      </div>`).join('')}
    </div>`),

  'im:toTask': (el) => {
    const message = IM_SAMPLES[el.dataset.provider];
    if (!message) return;
    closeModal();
    S.sel = null;
    S.taskDraft = {
      mode: 'fromIM', originView: S.view, imMessage: message,
      title: message.title, desc: '', sourceText: message.excerpt,
      projectId: message.projectId, assignee: message.assignee,
      dueOffset: message.dueOffset, priority: '中',
    };
    render();
  },

  'im:goto': (el, e) => {
    e && e.preventDefault();
    const t = getTask(el.dataset.id);
    toast(`即将打开「${t.source.label} · ${t.source.chatName}」中的原消息（原型不做真实跳转）`, { icon: 'msg' });
  },

  guide: () => openModal(`
    <div class="modal-head">${I('compass', 17)}<h3>演示导览</h3>
      <button class="icon-btn" data-act="modal:close">${I('x', 15)}</button></div>
    <div class="modal-body">
      <p class="muted" style="font-size:12.5px;margin-bottom:14px">
        前三条是这套方案区别于普通 Todo 工具的地方，建议按顺序看。</p>
      ${[
        ['1', '笔记 → 任务', '轻量的笔记待办可「转为任务」，点击任务行后在当前笔记右侧打开详情', 'note', 'n1'],
        ['2', '多来源汇聚', '手动、笔记、Agent、工作流、外部系统的待办混排在一个列表里', 'tasks', 'today'],
        ['3', 'Copilot 建任务与拆解', '一句话建任务，结果先给建议再由你确认', 'copilot', ''],
        ['4', '拆分给多人', '一条任务批量指派，自动生成每人一条子任务', 'split', 't25'],
        ['5', '外部任务只读', 'MES 投影进来的制造异常不能在这里改状态', 'ext', 't18'],
        ['6', '消息中心可操作卡片', '不跳转直接处理任务', 'messages', ''],
        ['7', '项目内任务页', '与任务中心是同一份数据的两个视图', 'proj', 'p1'],
      ].map(([n, title, desc, act, arg]) => `
        <button class="check-row" style="width:100%;text-align:left" data-act="guide:go" data-g="${act}" data-arg="${arg}">
          <span class="chip brand" style="margin-top:2px">${n}</span>
          <span class="tx"><b>${title}</b><span>${desc}</span></span>
          ${I('chevR', 14)}</button>`).join('')}
    </div>`),

  'guide:go': (el) => {
    const g = el.dataset.g, arg = el.dataset.arg;
    closeModal();
    if (g === 'note') { S.view = 'note'; S.noteId = arg; S.sel = null; }
    else if (g === 'tasks') { S.view = 'tasks'; S.nav = { kind: 'smart', key: arg }; S.groupBy = 'source'; S.sel = null; }
    else if (g === 'copilot') { S.view = 'tasks'; S.copilot = true; }
    else if (g === 'split') { S.view = 'tasks'; S.nav = { kind: 'project', key: 'p3' }; S.sel = arg; }
    else if (g === 'ext') { S.view = 'tasks'; S.nav = { kind: 'smart', key: 'today' }; S.sel = arg; }
    else if (g === 'messages') { S.view = 'messages'; }
    else if (g === 'proj') { S.view = 'project'; S.projPage = arg; }
    syncTab(); render();
  },

  nav: (el) => { S.nav = { kind: el.dataset.kind, key: el.dataset.key }; S.sel = null; S.quickAdding = false; render(); },
  group: (el) => { const k = el.dataset.k; S.collapsed.has(k) ? S.collapsed.delete(k) : S.collapsed.add(k); render(); },
  'toggle:done': () => { S.showDone = !S.showDone; render(); },
  'search:focus': () => { const i = $('#search'); if (i) i.focus(); },

  tab: (el) => { S.activeTab = el.dataset.id; const t = S.tabs.find((x) => x.id === el.dataset.id);
    S.view = t.view; if (t.noteId) S.noteId = t.noteId; S.sel = null; render(); },
  'tab:close': (el, e) => { e.stopPropagation(); S.tabs = S.tabs.filter((x) => x.id !== el.dataset.id);
    if (S.activeTab === el.dataset.id) { S.activeTab = S.tabs[0].id; S.view = S.tabs[0].view; }
    render(); },

  'task:open': (el) => { S.sel = el.dataset.id; render(); },
  'drawer:close': () => { S.sel = null; render(); },
  'task:expand': (el, e) => { e.stopPropagation(); const id = el.dataset.id;
    S.expanded.has(id) ? S.expanded.delete(id) : S.expanded.add(id); render(); },

  'task:toggle': (el, e) => {
    e.stopPropagation();
    const t = getTask(el.dataset.id);
    const was = t.status;
    if (t.status === '已完成') { setStatus(t, '待办'); render(); return; }
    setStatus(t, '已完成');
    // 重复任务：完成时生成下一个实例
    if (t.repeatRule && t.due) {
      const next = { ...t, id: uid('t'), status: '待办', completedAt: null, comments: [],
        due: { ...t.due, ts: t.due.ts + 7 * DAY } };
      delete next.repeatRule2; TASKS.push(next); t.repeatRule = null;
      toast(`已完成，并按重复规则生成了下一个实例（${fmtDue(next.due, '待办').text}）`, { icon: 'repeat' });
    } else {
      toast(`已完成「${esc(t.title.slice(0, 16))}${t.title.length > 16 ? '…' : ''}」`,
        { undo: true, onUndo: () => setStatus(t, was) });
    }
    render();
  },

  'task:extdone': (el, e) => {
    e.stopPropagation();
    const t = getTask(el.dataset.id);
    toast(`这条任务的状态由「${t.source.label}」维护，请前往该系统处理后自动回写`, { icon: 'ext' });
  },

  'src:open': (el, e) => {
    e.stopPropagation();
    const t = getTask(el.dataset.id);
    if (t.source.kind === '笔记') { S.view = 'note'; S.noteId = t.source.noteId; syncTab(); render(); return; }
    toast(`即将跳转到「${t.source.label}」${t.source.ref || ''}（原型不做真实跳转）`, { icon: 'ext' });
  },

  'note:goto': (el, e) => { e.preventDefault(); e.stopPropagation();
    S.view = 'note'; S.noteId = el.dataset.note; S.sel = null; syncTab(); render(); },

  'task:openFromNote': (el, e) => {
    if (e && (e.metaKey || e.ctrlKey)) { A['task:openInCenter'](el); return; }
    S.sel = el.dataset.id;
    render();
  },

  'task:openInCenter': (el) => {
    const id = el.dataset.id;
    const tab = { id: uid('tab'), title: '任务', view: 'tasks' };
    S.tabs.push(tab); S.activeTab = tab.id; S.view = 'tasks'; S.sel = id;
    const t = getTask(id);
    S.nav = t.projectId ? { kind: 'project', key: t.projectId } : { kind: 'smart', key: 'mine' };
    render();
  },

  'task:copy': () => toast('任务链接已复制', { icon: 'link' }),

  'task:menu': (el, e) => {
    e.stopPropagation();
    const t = getTask(el.dataset.id);
    openPop(el, `
      ${popItem('m:status', t.id, '', '改变状态', false, I('target', 13))}
      ${popItem('task:split', t.id, '', '拆分给多人', false, I('split', 13))}
      ${popItem('m:repeat', t.id, '', t.repeatRule ? '取消重复' : '设为每周重复', false, I('repeat', 13))}
      ${popItem('m:move', t.id, '', '移动到项目', false, I('folder', 13))}
      <div class="pop-sep"></div>
      ${popItem('task:copy', t.id, '', '复制链接', false, I('link', 13))}
      <button class="pop-item is-danger" data-act="task:del" data-id="${t.id}">${I('trash', 13)}<span>删除</span></button>`);
  },

  'm:repeat': (el) => { const t = getTask(el.dataset.id);
    if (t.repeatRule) { t.repeatRule = null; toast('已取消重复'); }
    else { if (!t.due) { closePop(); toast('要设为重复任务，得先有截止时间', { icon: 'alert' }); return; }
      t.repeatRule = 'FREQ=WEEKLY;INTERVAL=1'; toast('已设为每周重复，完成后会自动生成下一个实例'); }
    closePop(); render(); },

  'm:move': (el) => { const id = el.dataset.id;
    openPop(el, `<div class="pop-label">移动到</div>
      ${Object.values(PROJECTS).map((p) => popItem('do:move', id, `data-p="${p.id}"`, esc(p.name), false,
        `<span class="proj-dot" style="background:${p.color}"></span>`)).join('')}
      ${popItem('do:move', id, 'data-p=""', '我的待办', false, I('inbox', 13))}`); },
  'do:move': (el) => { const t = getTask(el.dataset.id); t.projectId = el.dataset.p || null;
    kids(t.id).forEach((c) => (c.projectId = t.projectId));
    closePop(); render(); toast(t.projectId ? `已移动到「${PROJECTS[t.projectId].name}」` : '已移到我的待办'); },

  'm:status': (el) => A['pop:status'](el),

  'task:del': (el) => { const t = getTask(el.dataset.id); t.deleted = true;
    kids(t.id).forEach((c) => (c.deleted = true));
    closePop(); if (S.sel === t.id) S.sel = null; render();
    toast('已移入回收站，保留 30 天', { undo: true, onUndo: () => { t.deleted = false; kids(t.id).forEach((c) => (c.deleted = false)); } }); },

  'toast:undo': (el) => { const t = S.toasts.find((x) => x.id === el.dataset.id);
    if (t && t.onUndo) t.onUndo();
    S.toasts = S.toasts.filter((x) => x.id !== el.dataset.id); render(); },

  /* ---------- 属性弹层 ---------- */
  'pop:group': (el) => openPop(el, `<div class="pop-label">分组方式</div>` +
    Object.entries({ due: '截止时间', assignee: '负责人', project: '项目', source: '来源', status: '状态', none: '不分组' })
      .map(([k, v]) => popItem('set:group', '', `data-v="${k}"`, v, S.groupBy === k)).join('')),
  'set:group': (el) => { S.groupBy = el.dataset.v; closePop(); render(); },

  'pop:sort': (el) => openPop(el, `<div class="pop-label">排序</div>` +
    Object.entries({ due: '按截止时间', priority: '按优先级' })
      .map(([k, v]) => popItem('set:sort', '', `data-v="${k}"`, v, S.sortBy === k)).join('')),
  'set:sort': (el) => { S.sortBy = el.dataset.v; closePop(); render(); },

  'pop:filter': (el) => openPop(el, `<div class="pop-label">按负责人筛选</div>` +
    popItem('set:filter', '', 'data-v=""', '全部', !S.filterAssignee) +
    Object.values(USERS).map((u) => popItem('set:filter', '', `data-v="${u.id}"`,
      esc(u.name) + (u.id === ME ? '（我）' : ''), S.filterAssignee === u.id, avatar(u.id, 'sm'))).join('') +
    `<div class="pop-sep"></div><div class="pop-label" style="font-weight:400;letter-spacing:0;text-transform:none">
      筛选和排序只对自己生效，不影响项目里的其他人</div>`),
  'set:filter': (el) => { S.filterAssignee = el.dataset.v || null; closePop(); render(); },

  'pop:status': (el) => { const id = el.dataset.id;
    openPop(el, `<div class="pop-label">状态</div>` +
      ['待办', '进行中', '已完成', '已取消'].map((s) =>
        popItem('set:status', id, `data-v="${s}"`, s, getTask(id).status === s)).join('')); },
  'set:status': (el) => { setStatus(getTask(el.dataset.id), el.dataset.v); closePop(); render(); },

  'pop:assignee': (el) => { const id = el.dataset.id; const t = getTask(id);
    const pool = t.projectId ? PROJECTS[t.projectId].members : [ME];
    openPop(el, `<div class="pop-label">负责人${t.projectId ? '（项目成员）' : ''}</div>` +
      pool.map((u) => popItem('set:assignee', id, `data-v="${u}"`, esc(U(u).name) + (u === ME ? '（我）' : ''),
        t.assignee === u, avatar(u, 'sm'))).join('') +
      `<div class="pop-sep"></div>` + popItem('set:assignee', id, 'data-v=""', '取消指派', !t.assignee)); },
  'set:assignee': (el) => { getTask(el.dataset.id).assignee = el.dataset.v || null; closePop(); render(); },

  'pop:due': (el) => { const id = el.dataset.id; const t = getTask(id);
    openPop(el, `<div class="pop-label">截止时间</div>
      ${[['今天', 0], ['明天', 1], ['本周五', (5 - new Date().getDay() + 7) % 7 || 7], ['下周一', (8 - new Date().getDay()) % 7 || 7], ['两周后', 14]]
        .map(([lb, n]) => popItem('set:due', id, `data-n="${n}"`, lb, false, I('cal', 13))).join('')}
      <div class="pop-sep"></div>
      ${popItem('set:allday', id, '', t.due && t.due.isAllDay ? '改为具体时刻' : '改为全天（不含时刻）', false, I('clock', 13))}
      ${popItem('set:due', id, 'data-n="none"', '清除截止时间', false, I('x', 13))}
      <div class="pop-label" style="font-weight:400;letter-spacing:0;text-transform:none">
        全天任务在任何时区都显示同一天</div>`); },
  'set:due': (el) => { const t = getTask(el.dataset.id);
    t.due = el.dataset.n === 'none' ? null : { ts: D(+el.dataset.n), isAllDay: false };
    if (!t.due) { t.reminder = null; t.repeatRule = null; }
    closePop(); render(); },
  'set:allday': (el) => { const t = getTask(el.dataset.id);
    if (t.due) { t.due.isAllDay = !t.due.isAllDay; if (t.due.isAllDay) t.due.ts = DA(dayDiff(t.due.ts)); }
    closePop(); render(); },

  'pop:prio': (el) => { const id = el.dataset.id;
    openPop(el, `<div class="pop-label">优先级</div>` +
      ['高', '中', '低'].map((p) => popItem('set:prio', id, `data-v="${p}"`, p, getTask(id).priority === p,
        `<span class="prio-dot prio-${p}"></span>`)).join('') +
      popItem('set:prio', id, 'data-v=""', '无', !getTask(id).priority)); },
  'set:prio': (el) => { getTask(el.dataset.id).priority = el.dataset.v || null; closePop(); render(); },

  'pop:remind': (el) => { const id = el.dataset.id; const t = getTask(id);
    if (!t.due) { toast('要设提醒，得先有截止时间', { icon: 'alert' }); return; }
    openPop(el, `<div class="pop-label">截止前提醒</div>` +
      [['准时提醒', 0], ['提前 30 分钟', 30], ['提前 2 小时', 120], ['提前 1 天', 1440]]
        .map(([lb, n]) => popItem('set:remind', id, `data-n="${n}"`, lb,
          t.reminder && t.reminder.beforeMinutes === n, I('bell', 13))).join('') +
      `<div class="pop-sep"></div>` + popItem('set:remind', id, 'data-n="none"', '不提醒', !t.reminder, I('x', 13)) +
      `<div class="pop-label" style="font-weight:400;letter-spacing:0;text-transform:none">通过消息中心与邮件送达</div>`); },
  'set:remind': (el) => { const t = getTask(el.dataset.id);
    t.reminder = el.dataset.n === 'none' ? null : { beforeMinutes: +el.dataset.n, channels: ['消息中心', '邮件'] };
    closePop(); render(); },

  'pop:follower': (el) => { const id = el.dataset.id; const t = getTask(id);
    const pool = t.projectId ? PROJECTS[t.projectId].members : Object.keys(USERS);
    openPop(el, `<div class="pop-label">关注人（只读，有变更收通知）</div>` +
      pool.filter((u) => u !== t.assignee).map((u) => popItem('set:follower', id, `data-v="${u}"`,
        esc(U(u).name), t.followers.includes(u), avatar(u, 'sm'))).join('')); },
  'set:follower': (el) => { const t = getTask(el.dataset.id); const v = el.dataset.v;
    t.followers = t.followers.includes(v) ? t.followers.filter((x) => x !== v) : [...t.followers, v];
    closePop(); render(); },

  'pop:collab': (el) => { const id = el.dataset.id; const t = getTask(id);
    const inProj = t.projectId ? PROJECTS[t.projectId].members : [];
    const outside = Object.keys(USERS).filter((u) => !inProj.includes(u));
    openPop(el, `<div class="pop-label">追加项目外协作者</div>
      ${outside.length ? outside.map((u) => popItem('set:collab', id, `data-v="${u}"`,
        esc(U(u).name) + ' · ' + esc(U(u).title), t.collaborators.includes(u), avatar(u, 'sm'))).join('')
        : '<div class="pop-item muted">项目已包含全部成员</div>'}
      <div class="pop-sep"></div>
      <div class="pop-label" style="font-weight:400;letter-spacing:0;text-transform:none">
        任务默认继承项目可见性，这里可以额外放进项目外的人</div>`); },
  'set:collab': (el) => { const t = getTask(el.dataset.id); const v = el.dataset.v;
    t.collaborators = t.collaborators.includes(v) ? t.collaborators.filter((x) => x !== v) : [...t.collaborators, v];
    closePop(); render(); toast(`已把 ${U(v).name} 加为该任务的协作者`); },

  /* ---------- 新建 / 子任务 / 评论 ---------- */
  'task:new': () => {
    S.sel = null;
    S.taskDraft = {
      mode: 'create', originView: S.view,
      title: '', desc: '', projectId: S.nav.kind === 'project' ? S.nav.key : null,
      assignee: ME,
    };
    render();
    setTimeout(() => $('#draftTitle') && $('#draftTitle').focus(), 30);
  },

  'quick:start': () => {
    S.quickAdding = true;
    render();
    setTimeout(() => $('#qa') && $('#qa').focus(), 0);
  },

  'sub:add': (el) => {
    const id = el.dataset.id;
    $('#subAdd').innerHTML = `<div class="quick-add-input" style="margin-top:4px">
      <span class="cbox"></span><input id="sa" data-parent="${id}" placeholder="子任务标题，回车创建"></div>`;
    $('#sa').focus();
  },

  'cmt:send': (el) => {
    const box = $('#cmt'); const text = box.value.trim(); if (!text) return;
    const t = getTask(el.dataset.id);
    t.comments.push({ id: uid('c'), by: ME, at: Date.now(), text });
    render(); toast('评论已发布，关注人会收到通知');
  },

  'link:add': (el) => { const id = el.dataset.id;
    openPop(el, `<div class="pop-label">关联一篇笔记</div>` +
      Object.values(NOTES).map((n) => popItem('do:link', id, `data-n="${n.id}"`, esc(n.title), false, I('note', 13))).join(''),
      { right: true }); },
  'do:link': (el) => { const t = getTask(el.dataset.id);
    if (!t.links.some((l) => l.noteId === el.dataset.n)) t.links.push({ kind: '执行依据', noteId: el.dataset.n });
    closePop(); render(); },

  /* ---------- 拆分给多人 ---------- */
  'task:split': (el, e) => {
    e && e.stopPropagation(); closePop();
    const t = getTask(el.dataset.id);
    const pool = t.projectId ? PROJECTS[t.projectId].members : Object.keys(USERS);
    openModal(`
      <div class="modal-head">${I('split', 17)}<h3>拆分给多人</h3>
        <button class="icon-btn" data-act="modal:close">${I('x', 15)}</button></div>
      <div class="modal-body">
        <div class="banner info" style="margin-bottom:14px">${I('info', 14)}<div>
          我们坚持<b>一事一人负责</b>，不做多负责人会签。需要多人各自交付时，
          在这里批量指派会为每人生成一条独立的子任务，父任务上显示合并进度。</div></div>
        <div class="field"><label>父任务</label>
          <div style="font-size:13.5px;font-weight:500">${esc(t.title)}</div></div>
        <div class="field"><label>子任务标题模板</label>
          <input type="text" id="spTpl" value="${esc(t.title)}">
          <div class="hint">生成时会自动加上「· 姓名」后缀</div></div>
        <div class="field"><label>指派给</label>
          ${pool.map((u) => `<label class="check-row" data-act="sp:pick" data-u="${u}">
            <span class="cbox" data-u="${u}"></span>
            <span class="tx" style="display:flex;align-items:center;gap:8px">${avatar(u, 'sm')}
              <span><b>${esc(U(u).name)}</b><span style="display:block">${esc(U(u).title)}</span></span></span>
          </label>`).join('')}</div>
      </div>
      <div class="modal-foot"><button class="btn" data-act="modal:close">取消</button>
        <button class="btn primary" data-act="sp:go" data-id="${t.id}">生成子任务</button></div>`);
  },
  'sp:pick': (el) => { const cb = el.querySelector('.cbox');
    const on = el.classList.toggle('is-on');
    cb.classList.toggle('is-done', on); cb.innerHTML = on ? I('check', 11, 3) : ''; },
  'sp:go': (el) => {
    const t = getTask(el.dataset.id);
    const picked = [...document.querySelectorAll('.check-row.is-on .cbox')].map((x) => x.dataset.u).filter(Boolean);
    if (!picked.length) { toast('至少选一个人', { icon: 'alert' }); return; }
    const tpl = $('#spTpl').value.trim() || t.title;
    picked.forEach((u) => TASKS.push({
      id: uid('t'), parentId: t.id, title: `${tpl} · ${U(u).name}`, projectId: t.projectId,
      status: '待办', assignee: u, creator: ME, due: t.due ? { ...t.due } : null,
      followers: [], collaborators: [], tags: [], comments: [], links: [], desc: '',
      priority: t.priority, completedAt: null, reminder: null, repeatRule: null,
      activity: [], source: { kind: '手动' },
    }));
    if (t.status === '待办') t.status = '进行中';
    S.expanded.add(t.id); closeModal(); render();
    toast(`已生成 ${picked.length} 条子任务，每人一条`, { icon: 'split' });
  },

  /* ---------- 笔记联动 ---------- */
  'note:toggle': (el) => {
    const n = NOTES[S.noteId];
    const b = n.blocks.find((x) => x.id === el.dataset.b);
    if (b.taskId) {
      const t = getTask(b.taskId);
      setStatus(t, t.status === '已完成' ? '待办' : '已完成');
      render();
      toast(t.status === '已完成'
        ? `已完成，任务中心的「${esc(t.title.slice(0, 14))}」同步更新` : '已恢复为未完成，任务中心同步更新');
    } else { b.done = !b.done; render(); }
  },

  'note:promote': (el) => {
    const n = NOTES[S.noteId];
    const b = n.blocks.find((x) => x.id === el.dataset.b);
    S.sel = null;
    S.taskDraft = {
      mode: 'convertTodo', originView: S.view, noteId: n.id, blockId: b.id,
      projectId: n.projectId, title: b.text, desc: '', sourceText: b.text,
      assignee: null,
    };
    render();
  },

  'sel:toTask': (el) => {
    const text = (el.dataset.text || window.getSelection().toString() || '').trim();
    const blockIndex = +el.dataset.blockIndex;
    clearSelToolbar();
    if (!text || !Number.isInteger(blockIndex)) return;
    S.sel = null;
    S.taskDraft = {
      mode: 'fromSelection', originView: S.view, noteId: S.noteId, blockIndex,
      projectId: NOTES[S.noteId].projectId, title: text, desc: '', sourceText: text,
      assignee: null,
    };
    window.getSelection().removeAllRanges();
    render();
  },

  'draft:cancel': () => {
    S.taskDraft = null;
    render();
  },

  'draft:create': () => {
    const d = S.taskDraft;
    if (!d) return;
    const n = d.noteId ? NOTES[d.noteId] : null;
    const title = $('#draftTitle').value.trim();
    if (!title) { toast('标题不能为空', { icon: 'alert' }); return; }
    const dueValue = $('#draftDue').value;
    const projectId = d.mode === 'create' || d.mode === 'fromIM' ? ($('#draftProject').value || null) : d.projectId;
    const assignee = $('#draftUser').value || null;
    if (!projectId && assignee && assignee !== ME) {
      toast('我的待办只能指派给自己', { icon: 'alert' }); return;
    }
    if (projectId && assignee && !PROJECTS[projectId].members.includes(assignee)) {
      toast(`${U(assignee).name} 不是该项目成员`, { icon: 'alert' }); return;
    }
    const todoBlock = d.mode === 'convertTodo' ? n.blocks.find((b) => b.id === d.blockId) : null;
    const t = {
      id: uid('t'), title, projectId,
      status: todoBlock && todoBlock.done ? '已完成' : '待办', assignee, creator: ME,
      due: dueValue === '' ? null : { ts: D(+dueValue), isAllDay: false },
      parentId: null, followers: [], collaborators: [], tags: [], comments: [],
      links: n ? [{ kind: '执行依据', noteId: n.id }] : [], desc: $('#draftDesc').value.trim(),
      priority: $('#draftPrio').value || null,
      completedAt: todoBlock && todoBlock.done ? Date.now() : null,
      reminder: null, repeatRule: null,
      activity: d.mode === 'convertTodo' ? [`由笔记《${n.title}》的笔记待办转为任务`]
        : d.mode === 'fromSelection' ? [`由笔记《${n.title}》的选中正文转为任务`]
          : d.mode === 'fromIM' ? [`由${d.imMessage.label}「${d.imMessage.chatName}」中的消息创建，经用户确认`] : [],
      source: d.mode === 'create' ? { kind: '手动' }
        : d.mode === 'fromIM' ? SRC.im(d.imMessage)
        : SRC.note(n.id, d.mode === 'convertTodo' ? d.blockId : `selection:${d.blockIndex}`),
    };
    TASKS.unshift(t);
    if (d.mode === 'convertTodo') todoBlock.taskId = t.id;
    if (d.mode === 'fromSelection') n.blocks.splice(d.blockIndex + 1, 0, { type: 'taskcard', id: uid('b'), taskId: t.id });
    S.taskDraft = null;
    S.sel = t.id;
    if (d.mode === 'create' || d.mode === 'fromIM') S.nav = projectId ? { kind: 'project', key: projectId } : { kind: 'personal', key: 'my' };
    render();
    toast(d.mode === 'convertTodo' ? '已转为任务，原位置现在显示任务行'
      : d.mode === 'fromSelection' ? '任务已创建，并插入到所选段落下方'
        : d.mode === 'fromIM' ? `任务已创建，并保留${d.imMessage.label}来源` : '任务已创建', { icon: 'task' });
  },

  /* ---------- 消息中心 ---------- */
  'msg:open': (el) => A['task:openInCenter'](el),
  'msg:done': (el) => { const t = getTask(el.dataset.id); setStatus(t, '已完成');
    const m = MESSAGES.find((x) => x.id === el.dataset.m); if (m) m.unread = false;
    render(); toast(`已完成「${esc(t.title.slice(0, 16))}」，无需离开消息中心`); },
  'msg:reply': (el) => { const m = MESSAGES.find((x) => x.id === el.dataset.m); if (m) m.unread = false;
    render(); toast('回复已发送'); },

  /* ---------- Copilot ---------- */
  'cp:open': () => { S.copilot = true; renderFloat(); setTimeout(() => $('#cpInput') && $('#cpInput').focus(), 30); },
  'cp:close': () => { S.copilot = false; renderFloat(); },
  'cp:fill': (el) => { S.copilot = true; renderFloat();
    const i = $('#cpInput'); i.value = el.dataset.q; i.focus(); },
  'cp:send': () => cpSend(),
  'cp:goto': (el) => { S.copilot = false; openTaskTab(el.dataset.id); },

  'cp:accept': (el) => {
    const m = S.cpMsgs.find((x) => x.id === el.dataset.id); const d = m.draft;
    const t = { id: uid('t'), title: d.title, projectId: d.projectId, status: '待办',
      assignee: d.assignee, creator: ME, due: d.due, priority: d.priority,
      parentId: null, followers: [], collaborators: [], tags: [], comments: [], links: [],
      desc: '', completedAt: null, reminder: null, repeatRule: null,
      activity: ['由 Copilot 根据一句话描述生成，经你确认后创建'], source: SRC.copilot };
    TASKS.unshift(t); m.settled = '创建';
    S.cpMsgs.push({ id: uid('m'), role: 'ai', text: '已创建。你可以在任务中心看到它。' });
    if (t.projectId) S.nav = { kind: 'project', key: t.projectId };
    S.sel = t.id; render(); toast('任务已创建');
  },
  'cp:redo': (el) => { const m = S.cpMsgs.find((x) => x.id === el.dataset.id);
    m.settled = '重写'; cpReply(m.draft.src, true); },
  'cp:drop': (el) => { const m = S.cpMsgs.find((x) => x.id === el.dataset.id);
    m.settled = '放弃'; renderFloat(); toast('已放弃，没有写入任何数据'); },

  'cp:pick': (el) => { const m = S.cpMsgs.find((x) => x.id === el.dataset.id);
    m.breakdown[+el.dataset.i].on = !m.breakdown[+el.dataset.i].on; renderFloat(); },
  'cp:acceptSubs': (el) => {
    const m = S.cpMsgs.find((x) => x.id === el.dataset.id);
    const parent = getTask(m.parentId);
    const picked = m.breakdown.filter((b) => b.on);
    if (!picked.length) { toast('至少选一条', { icon: 'alert' }); return; }
    picked.forEach((b, i) => TASKS.push({
      id: uid('t'), parentId: parent.id, title: b.title, projectId: parent.projectId,
      status: '待办', assignee: parent.assignee, creator: ME,
      due: parent.due ? { ts: parent.due.ts - (picked.length - i) * DAY, isAllDay: false } : null,
      followers: [], collaborators: [], tags: [], comments: [], links: [], desc: '',
      priority: null, completedAt: null, reminder: null, repeatRule: null,
      activity: ['由 Copilot 拆解建议生成'], source: SRC.copilot,
    }));
    m.settled = '采纳'; S.expanded.add(parent.id); S.sel = parent.id;
    render(); toast(`已采纳 ${picked.length} 条子任务`, { icon: 'ai' });
  },

  'ai:breakdown': (el) => { S.copilot = true; cpBreakdown(el.dataset.id); },

  'modal:close': () => closeModal(),
  'modal:bg': (el, e) => { if (e.target === el) closeModal(); },
};

/* ---------- Copilot 逻辑 ---------- */
function cpPush(m) { S.cpMsgs.push(m); renderFloat(); const b = $('#cpBody'); if (b) b.scrollTop = b.scrollHeight; }

function cpSend() {
  const i = $('#cpInput'); if (!i) return;
  const text = i.value.trim(); if (!text) return;
  i.value = '';
  cpPush({ id: uid('m'), role: 'me', text });
  cpReply(text);
}

function cpReply(text, isRedo) {
  S.cpBusy = true; renderFloat();
  setTimeout(() => {
    S.cpBusy = false;

    // 意图 1：查询待办
    if (/有哪些|查一下|我的待办|要紧|这周|安排/.test(text)) {
      const list = TASKS.filter((t) => t.assignee === ME && !isClosed(t) && t.due && dayDiff(t.due.ts) <= 7)
        .sort((a, b) => a.due.ts - b.due.ts).slice(0, 6).map((t) => t.id);
      cpPush({ id: uid('m'), role: 'ai', list,
        text: `你这周有 <b>${list.length}</b> 条待办，其中 ${TASKS.filter((t) => t.assignee === ME && isOverdue(t)).length} 条已逾期。点一条可以直接打开。` });
      return;
    }

    // 意图 2：拆解
    const mm = text.match(/拆解[「"]?(.+?)[」"]?$/);
    if (mm) {
      const t = TASKS.find((x) => x.title.includes(mm[1].replace(/[「」"]/g, '')));
      if (t) { cpBreakdown(t.id, true); return; }
    }

    // 意图 3：建任务
    const d = parseDraft(text);
    cpPush({ id: uid('m'), role: 'ai', draft: d,
      text: isRedo ? '换个理解方式，你看这版对不对：'
        : '我从这句话里解析出一条任务。<b>确认后才会写入</b>，你可以先检查一下：' });
  }, isRedo ? 500 : 850);
}

function parseDraft(text) {
  const d = { src: text, title: text, assignee: ME, due: null, projectId: null, priority: null };

  // 人名
  for (const u of Object.values(USERS)) {
    if (u.id !== ME && text.includes(u.name)) { d.assignee = u.id; break; }
  }
  // 时间
  const rules = [[/今天|今日/, 0], [/明天/, 1], [/后天/, 2], [/下周一/, 8 - new Date().getDay() || 7],
    [/下周三/, (10 - new Date().getDay()) % 7 + 7], [/本周五|这周五/, (5 - new Date().getDay() + 7) % 7 || 5],
    [/下周/, 7], [/一周内|七天/, 7], [/两周/, 14]];
  for (const [re, n] of rules) if (re.test(text)) { d.due = { ts: D(n), isAllDay: false }; break; }
  if (!d.due) d.due = { ts: D(3), isAllDay: false };
  // 优先级
  if (/优先级高|紧急|加急|很急|最高优先/.test(text)) d.priority = '高';
  else if (/优先级低|不急/.test(text)) d.priority = '低';
  else d.priority = '中';
  // 项目
  for (const p of Object.values(PROJECTS)) if (text.includes(p.name)) { d.projectId = p.id; break; }
  if (!d.projectId) {
    if (/LX32|MCU|量产|投片|流片|晶圆|RTL|GDS|签核|STA/.test(text)) d.projectId = 'p1';
    else if (/车规|数据手册|Datasheet|AEC-Q100|料号|产品发布/.test(text)) d.projectId = 'p2';
    else if (/样片|客户验证|评估板|送样/.test(text)) d.projectId = 'p3';
  }
  // 标题清洗
  let title = text
    .replace(/(下周三|下周一|下周|明天|后天|今天|本周五|这周五|两周内|一周内|七天内)之?前?/g, '')
    .replace(/[，,。]?优先级(高|中|低)/g, '')
    .replace(/^让|^请|^帮我|^麻烦/g, '')
    .replace(new RegExp('^(' + Object.values(USERS).map((u) => u.name).join('|') + ')', ''), '')
    .replace(/^[，,、\s]+|[，,。\s]+$/g, '');
  d.title = title || text;
  return d;
}

const BREAKDOWNS = {
  t4: [
    { title: '梳理竞品 MCU 的核心规格表述', hint: '找出可对标与需要注明测试条件的指标' },
    { title: '与销售、FAE 对齐卖点排序', hint: '解决评论里低功耗与算力的排序分歧' },
    { title: '产出技术一页纸并同步产品团队', hint: '首批客户送样前完成' },
  ],
  default: [
    { title: '明确交付物与验收标准', hint: '先把「做完了」的定义写清楚' },
    { title: '拉齐相关方并确认排期', hint: '避免推进到一半才发现依赖没通' },
    { title: '产出初稿并走一轮评审', hint: '留出返工时间' },
    { title: '定稿并同步给执行方', hint: '收口动作' },
  ],
};

function cpBreakdown(taskId, fromChat) {
  const t = getTask(taskId);
  if (!fromChat) cpPush({ id: uid('m'), role: 'me', text: `拆解「${t.title}」` });
  S.cpBusy = true; renderFloat();
  setTimeout(() => {
    S.cpBusy = false;
    const base = BREAKDOWNS[taskId] || BREAKDOWNS.default;
    cpPush({ id: uid('m'), role: 'ai', parentId: taskId,
      breakdown: base.map((b) => ({ ...b, on: true })),
      text: `我按交付节奏把「<b>${esc(t.title)}</b>」拆成了 ${base.length} 步。
             这些只是<b>建议</b>，勾选你认可的再采纳——AI 的产出不会直接写进你的任务。` });
  }, 900);
}

/* ============================================================
   事件绑定
   ============================================================ */

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) { if (!e.target.closest('.pop')) closePop(); clearSelToolbar(e); return; }
  const act = el.dataset.act;
  if (!e.target.closest('.pop') && !act.startsWith('pop:') && !act.startsWith('m:') && act !== 'task:menu'
      && act !== 'link:add' && act !== 'task:split') closePop();
  if (A[act]) { e.preventDefault(); A[act](el, e); }
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'search') {
    S.search = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const i = $('#search'); if (i) { i.focus(); i.setSelectionRange(pos, pos); }
  }
  if (e.target.id === 'cpInput') { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px'; }
  if (e.target.id === 'cmt') { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px'; }
});

document.addEventListener('keydown', (e) => {
  if (e.target.id === 'qa') {
    if (e.key === 'Enter') {
      const title = e.target.value.trim();
      if (title) {
        const p = S.nav.kind === 'project' ? S.nav.key : null;
        TASKS.unshift({ id: uid('t'), title, projectId: p, status: '待办', assignee: ME, creator: ME,
          due: null, parentId: null, followers: [], collaborators: [], tags: [], comments: [], links: [],
          desc: '', priority: null, completedAt: null, reminder: null, repeatRule: null,
          activity: [], source: { kind: '手动' } });
        S.quickAdding = true; render(); setTimeout(() => $('#qa') && $('#qa').focus(), 0);
      }
    }
    if (e.key === 'Escape') { S.quickAdding = false; render(); }
    return;
  }
  if (e.target.id === 'sa') {
    if (e.key === 'Enter') {
      const title = e.target.value.trim();
      const parent = getTask(e.target.dataset.parent);
      if (title) {
        TASKS.push({ id: uid('t'), parentId: parent.id, title, projectId: parent.projectId,
          status: '待办', assignee: parent.assignee, creator: ME, due: null, followers: [], collaborators: [],
          tags: [], comments: [], links: [], desc: '', priority: null, completedAt: null,
          reminder: null, repeatRule: null, activity: [], source: { kind: '手动' } });
        S.expanded.add(parent.id); render();
        A['sub:add']({ dataset: { id: parent.id } });
      }
    }
    if (e.key === 'Escape') render();
    return;
  }
  if (e.target.id === 'cpInput' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); cpSend(); return; }
  if (e.target.id === 'cmt' && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
    const b = document.querySelector('[data-act="cmt:send"]'); if (b) A['cmt:send'](b); return;
  }
  if (e.key === 'Escape') { if (S.modal) closeModal(); else if (S.pop) closePop();
    else if (S.taskDraft) { S.taskDraft = null; render(); }
    else if (S.sel) { S.sel = null; render(); } }
});

/* 行内编辑（标题 / 描述） */
document.addEventListener('focusout', (e) => {
  const el = e.target.closest('[data-edit]');
  if (!el) return;
  const t = getTask(el.dataset.id); if (!t) return;
  const v = el.innerText.trim();
  if (el.dataset.edit === 'title') { if (v) t.title = v; }
  else { t.desc = v === '添加描述…' ? '' : v; }
  render();
});
document.addEventListener('keydown', (e) => {
  const el = e.target.closest('[data-edit="title"]');
  if (el && e.key === 'Enter') { e.preventDefault(); el.blur(); }
}, true);

/* 页签拖拽 */
let dragTab = null;
document.addEventListener('dragstart', (e) => {
  const t = e.target.closest('.tab'); if (!t) return;
  dragTab = t.dataset.id; t.classList.add('is-dragging');
});
document.addEventListener('dragend', () => { dragTab = null; render(); });
document.addEventListener('dragover', (e) => {
  const t = e.target.closest('.tab'); if (!t || !dragTab || t.dataset.id === dragTab) return;
  e.preventDefault();
  const from = S.tabs.findIndex((x) => x.id === dragTab);
  const to = S.tabs.findIndex((x) => x.id === t.dataset.id);
  const [m] = S.tabs.splice(from, 1); S.tabs.splice(to, 0, m);
  const el = document.querySelector('.tabbar');
  if (el) el.innerHTML = renderTabs().replace(/^<div class="tabbar">|<\/div>$/g, '');
});

/* 笔记划词工具栏 */
function clearSelToolbar(e) {
  if (e && e.target.closest('.sel-toolbar')) return;
  const t = $('.sel-toolbar'); if (t) t.remove();
}
document.addEventListener('mouseup', (e) => {
  if (S.view !== 'note') return;
  if (e.target.closest('.sel-toolbar')) return;
  setTimeout(() => {
    clearSelToolbar();
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;
    const text = sel.toString().trim();
    if (text.length < 2) return;
    const anchor = sel.anchorNode.parentElement;
    const block = anchor && anchor.closest('[data-sel]');
    if (!block) return;
    const r = sel.getRangeAt(0).getBoundingClientRect();
    const d = document.createElement('div');
    d.className = 'sel-toolbar';
    d.innerHTML = `<button>${I('msg', 13)}评论</button><div class="sep"></div>
      <button data-act="sel:toTask" data-text="${esc(text)}" data-block-index="${block.dataset.blockIndex}">${I('task', 13)}转为任务</button><div class="sep"></div>
      <button>${I('ai', 13)}问 Copilot</button>`;
    document.body.appendChild(d);
    const w = d.getBoundingClientRect().width;
    d.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8)) + 'px';
    d.style.top = (r.top - 42) + 'px';
  }, 10);
});

/* ---------- 启动 ---------- */
render();
