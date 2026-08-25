/* ============================================================
   示例数据
  半导体公司场景：一家无晶圆厂芯片设计公司
   ============================================================ */

const DAY = 86400000;
const TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
const T0 = TODAY.getTime();

/** 相对今天的第 n 天的某个时刻 */
const D = (n, h = 18, m = 0) => T0 + n * DAY + h * 3600000 + m * 60000;
/** 相对今天的第 n 天（全天） */
const DA = (n) => T0 + n * DAY;

const USERS = {
  u1: { id: 'u1', name: '林知远', color: '#5f6f86', title: '产品线负责人' },
  u2: { id: 'u2', name: '陈昭',   color: '#8a6f58', title: '产品市场经理' },
  u3: { id: 'u3', name: '周迦',   color: '#8b6268', title: '数字 IC 设计负责人' },
  u4: { id: 'u4', name: '许清',   color: '#5f7d74', title: '应用工程师' },
  u5: { id: 'u5', name: '马原',   color: '#58738f', title: '供应链经理' },
  u6: { id: 'u6', name: '叶隽',   color: '#756a8c', title: '芯片验证工程师' },
};

const ME = 'u1';
const ORGANIZATION = { name: '砺芯半导体', short: '砺' };

const PROJECTS = {
  p1: { id: 'p1', name: 'LX32 MCU 量产导入', color: '#6d62f7', members: ['u1','u2','u3','u4','u5','u6'] },
  p2: { id: 'p2', name: '车规芯片产品发布',   color: '#e0762a', members: ['u1','u2','u3','u4','u6'] },
  p3: { id: 'p3', name: '客户样片验证',       color: '#17a866', members: ['u1','u2','u4','u6'] },
};

const IM_SAMPLES = {
  feishu: {
    provider: 'feishu', label: '飞书消息', chatName: 'LX32 量产项目组', sender: 'u3',
    messageId: 'om_2841', href: '#im/feishu/om_2841', projectId: 'p1', assignee: 'u4', dueOffset: 3,
    excerpt: '客户希望数据手册补充 SPI 在低温条件下的时序边界，周三前能给吗？',
    title: '补充 SPI 低温时序边界说明',
  },
  wecom: {
    provider: 'wecom', label: '企业微信消息', chatName: '客户 B 样片支持群', sender: 'u2',
    messageId: 'wm_1093', href: '#im/wecom/wm_1093', projectId: 'p3', assignee: 'u2', dueOffset: 5,
    excerpt: '第二批样片寄出前再确认一次收货地址和联系人，周五前处理。',
    title: '确认客户 B 样片收货地址与联系人',
  },
};

/* ------------------------------------------------------------
   笔记
   ------------------------------------------------------------ */

const NOTES = {
  n1: {
    id: 'n1', title: 'LX32 MCU 量产导入 · 项目周会纪要', projectId: 'p1',
    author: 'u1', updatedAt: D(-5, 16, 20),
    blocks: [
      { type: 'p', text: `时间：上周四 14:00–15:30　参会：产品、设计、验证、供应链　主持：${USERS.u1.name}` },
      { type: 'h2', text: '会议结论' },
      { type: 'p', text: '工程批样片已完成首轮功能验证。本周必须关闭量产版 RTL 的签核问题，否则会错过晶圆厂 9 月投片窗口。首批晶圆采购价格单独拉会评审，本次不做结论。' },
      { type: 'h2', text: '待办事项' },
      { type: 'todo', id: 'b1', text: '关闭量产版 RTL 签核问题',              taskId: 't1' },
      { type: 'todo', id: 'b2', text: '输出量产签核报告与交付清单',            taskId: 't2' },
      { type: 'todo', id: 'b3', text: '确认晶圆厂投片窗口',                  taskId: 't3' },
      { type: 'todo', id: 'b4', text: '收集三家封测厂历史良率数据',            taskId: null },
      { type: 'todo', id: 'b5', text: '同步财务本次流片的 NRE 预算口径',       taskId: null },
      { type: 'h2', text: '风险与开放问题' },
      { type: 'p', text: '封测厂 A 的报价比另外两家高出约 18%，需要在本周内拆清测试时长、良率假设与治具摊销，否则会影响首批封装数量。QFN48 封装方案因引脚复用风险暂时搁置。' },
    ],
  },
  n2: {
    id: 'n2', title: '车规芯片产品发布 · 数据手册评审稿', projectId: 'p2',
    author: 'u4', updatedAt: D(-2, 11, 5),
    blocks: [
      { type: 'p', text: '本稿基于上一轮 12 家客户的选型问题，对电气参数、功能安全与封装信息重新编排，减少客户在不同章节间来回查找。' },
      { type: 'h2', text: '待办事项' },
      { type: 'todo', id: 'b7', text: '数据手册参数架构定稿', taskId: 't20' },
      { type: 'todo', id: 'b8', text: '与质量团队对齐 AEC-Q100 表述', taskId: null },
    ],
  },
  n3: {
    id: 'n3', title: '客户样片验证方案 v2', projectId: 'p3',
    author: 'u4', updatedAt: D(-1, 9, 40),
    blocks: [
      { type: 'p', text: '相比 v1，本版把工作电压、温度与负载条件矩阵提前，补充异常复位和低功耗唤醒的边界场景。' },
      { type: 'h2', text: '待办事项' },
      { type: 'todo', id: 'b9', text: '样片验证方案 v2 评审', taskId: 't26' },
    ],
  },
};

/* ------------------------------------------------------------
   任务
   source.kind: 手动 | 笔记 | Copilot | Agent | 工作流 | 外部
   ------------------------------------------------------------ */

const SRC = {
  manual:  { kind: '手动' },
  note:    (noteId, blockId) => ({ kind: '笔记', noteId, blockId, label: NOTES[noteId].title, href: '#note/' + noteId }),
  copilot: { kind: 'Copilot', label: 'Copilot 生成' },
  agent:   (name) => ({ kind: 'Agent', label: name }),
  flow:    (name) => ({ kind: '工作流', label: name }),
  im:      (message) => ({
    kind: 'IM', provider: message.provider, label: message.label,
    chatName: message.chatName, messageId: message.messageId,
    sender: message.sender, excerpt: message.excerpt, href: message.href,
  }),
  ext:     (app, ref) => ({ kind: '外部', label: app, ref, external: true, href: '#' }),
};

let TASKS = [
  /* ---------- 项目 p1：LX32 MCU 量产导入 ---------- */
  {
    id: 't1', title: '关闭量产版 RTL 签核问题', projectId: 'p1',
    status: '进行中', assignee: 'u3', creator: 'u1', followers: ['u1','u2'],
    due: { ts: D(-2), isAllDay: false }, priority: '高', tags: ['签核'],
    source: SRC.note('n1', 'b1'),
    desc: '关闭三个高优先级签核问题，完成后同步验证与供应链，量产交付按这个版本冻结。',
    comments: [
      { id: 'c1', by: 'u3', at: D(-3, 10, 12), text: '三个问题里已经关闭两个，剩下低温慢角下的 SRAM 接口保持时间还差 18 ps。' },
      { id: 'c2', by: 'u1', at: D(-3, 14, 30), text: '请验证团队今晚补一轮 -40°C 回归，明天签核会上一起收口。' },
    ],
  },
  {
    id: 't2', title: '输出量产签核报告与交付清单', projectId: 'p1',
    status: '待办', assignee: 'u3', creator: 'u1', followers: [],
    due: { ts: D(3), isAllDay: false }, priority: '中', tags: ['签核'],
    source: SRC.note('n1', 'b2'),
    desc: '签核问题关闭后开始。交付清单覆盖 RTL、网表、GDS、约束文件和版本说明。',
  },
  { id: 't2a', parentId: 't2', title: 'STA 签核报告定稿', projectId: 'p1', status: '待办', assignee: 'u3', creator: 'u1', due: { ts: D(2), isAllDay: false }, source: SRC.manual },
  { id: 't2b', parentId: 't2', title: '交付清单盘点（RTL + GDS + 文档）', projectId: 'p1', status: '待办', assignee: 'u6', creator: 'u1', due: { ts: D(3), isAllDay: false }, source: SRC.manual },

  {
    id: 't3', title: '确认晶圆厂投片窗口', projectId: 'p1',
    status: '待办', assignee: 'u5', creator: 'u1', followers: ['u1'],
    due: { ts: DA(0), isAllDay: true }, priority: '高', tags: ['投片'],
    source: SRC.note('n1', 'b3'),
    desc: '备选窗口为 9 月 18 日与 10 月 2 日，需要同时确认晶圆产能、光罩交付和 NRE 预算。',
  },
  {
    id: 't4', title: '撰写 LX32 对外技术口径', projectId: 'p1',
    status: '进行中', assignee: 'u1', creator: 'u1', followers: ['u2'],
    due: { ts: D(0, 18), isAllDay: false }, priority: '高', tags: ['产品发布'],
    source: SRC.manual,
    desc: '统一核心规格与应用边界，避免产品市场、销售和 FAE 三条线口径不一致。产出技术一页纸，送样前分发到各团队。',
    links: [{ kind: '执行依据', noteId: 'n1' }],
    comments: [
      { id: 'c3', by: 'u2', at: D(-1, 16, 45), text: '销售希望把「低功耗」放在第一卖点，和当前按算力优先的排序不一样，需要拉齐一下。' },
    ],
  },
  { id: 't4a', parentId: 't4', title: '梳理三项核心规格', projectId: 'p1', status: '已完成', completedAt: D(-1, 15), assignee: 'u1', creator: 'u1', source: SRC.manual },
  { id: 't4b', parentId: 't4', title: '与产品市场对齐技术口径', projectId: 'p1', status: '进行中', assignee: 'u2', creator: 'u1', due: { ts: D(0), isAllDay: false }, source: SRC.manual },
  { id: 't4c', parentId: 't4', title: '产出技术一页纸', projectId: 'p1', status: '待办', assignee: 'u1', creator: 'u1', due: { ts: D(1), isAllDay: false }, source: SRC.manual },

  { id: 't5', title: '与质量团队确认车规级表述', projectId: 'p1', status: '待办', assignee: 'u4', creator: 'u1', due: { ts: D(1), isAllDay: false }, priority: '中', tags: ['合规'], source: SRC.manual, desc: '重点确认 AEC-Q100 测试进度与功能安全相关表述，避免对外承诺超出当前认证范围。' },
  { id: 't6', title: '首批客户送样排期表', projectId: 'p1', status: '待办', assignee: 'u2', creator: 'u1', due: { ts: D(5), isAllDay: false }, priority: '低', tags: ['客户'], source: SRC.manual },
  { id: 't7', title: '量产评审会材料彩排', projectId: 'p1', status: '待办', assignee: 'u5', creator: 'u1', due: { ts: DA(9), isAllDay: true }, priority: '中', tags: ['量产评审'], source: SRC.manual },
  { id: 't8', title: '重点客户送样名单', projectId: 'p1', status: '待办', assignee: 'u2', creator: 'u1', followers: ['u1'], due: { ts: D(-1), isAllDay: false }, priority: '中', tags: ['客户'], source: SRC.manual, desc: '按汽车电子、工业控制、智能家电三类分层，标注样片数量和支持优先级。' },
  { id: 't9', title: '首版流片 Go/No-Go 评审', projectId: 'p1', status: '待办', assignee: 'u1', creator: 'u1', followers: ['u5'], due: { ts: D(2, 15), isAllDay: false }, priority: '高', tags: ['决策'], source: SRC.manual, desc: '需要设计团队给出签核风险，供应链给出晶圆与光罩成本区间。', links: [{ kind: '执行依据', noteId: 'n1' }] },
  { id: 't10', title: '竞品 MCU 规格跟踪', projectId: 'p1', status: '待办', assignee: 'u6', creator: 'u1', due: { ts: D(4), isAllDay: false }, priority: '低', repeatRule: 'FREQ=WEEKLY;INTERVAL=1', tags: ['情报'], source: SRC.manual, desc: '每周更新一次主频、存储、功耗和外设配置，同步到产品周会。' },

  { id: 't11', title: '产品立项评审材料', projectId: 'p1', status: '已完成', completedAt: D(-6, 17, 30), assignee: 'u1', creator: 'u1', due: { ts: D(-6), isAllDay: false }, priority: '高', source: SRC.manual },
  { id: 't12', title: 'LX32 正式料号确认', projectId: 'p1', status: '已完成', completedAt: D(-4, 11, 10), assignee: 'u2', creator: 'u1', due: { ts: D(-4), isAllDay: false }, priority: '中', source: SRC.manual },
  { id: 't13', title: '首批晶圆产能确认', projectId: 'p1', status: '已完成', completedAt: D(-2, 9, 50), assignee: 'u5', creator: 'u1', due: { ts: D(-2), isAllDay: false }, priority: '高', source: SRC.manual },
  { id: 't14', title: 'QFN48 封装方案', projectId: 'p1', status: '已取消', assignee: 'u3', creator: 'u1', priority: '低', source: SRC.manual, desc: '因引脚复用与散热裕量不足暂时搁置，下个版本重新评估。' },

  {
    id: 't15', title: '整理 LX32 FAE 常见问题库', projectId: 'p1',
    status: '待办', assignee: 'u1', creator: 'u1',
    due: { ts: D(6), isAllDay: false }, priority: '中', tags: ['客户支持'],
    source: SRC.copilot,
    desc: '覆盖销售、FAE 与客户研发三类高频问题，首批送样前一周定稿。',
  },
  {
    id: 't16', title: '跟进三家封测厂报价差异', projectId: 'p1',
    status: '待办', assignee: 'u5', creator: 'u1', followers: ['u1'],
    due: { ts: D(1), isAllDay: false }, priority: '高', tags: ['供应链'],
    source: SRC.agent('供应链分析 Agent'),
    desc: '封测厂 A 报价高出约 18%，需要拆清楚测试时长、良率假设和治具摊销带来的差异。',
  },
  {
    id: 't17', title: '量产签核终审', projectId: 'p1',
    status: '待办', assignee: 'u1', creator: 'u1',
    due: { ts: D(7), isAllDay: false }, priority: '高',
    source: SRC.flow('量产发布审批流'),
    desc: '工作流执行到人工节点，签字后自动向晶圆厂释放 GDS 与投片指令。',
  },
  {
    id: 't18', title: '异常单 #2841 晶圆 CP 良率低于基线', projectId: 'p1',
    status: '进行中', assignee: 'u6', creator: 'u6',
    due: { ts: D(0, 20), isAllDay: false }, priority: '高',
    source: SRC.ext('制造执行系统 MES', '#2841'),
    desc: '工程批次 CP 良率为 87%，低于 94% 的基线，需要定位失效 bin 分布并给出处理结论。',
  },
  {
    id: 't19', title: '候选人二面评价待填写（模拟 IC 工程师）', projectId: null,
    status: '待办', assignee: 'u1', creator: 'u1',
    due: { ts: D(1, 12), isAllDay: false }, priority: '中',
    source: SRC.ext('招聘系统', 'C-1093'),
    desc: '二面已完成 2 天，评价表逾期未填会自动提醒到部门负责人。',
  },

  /* ---------- 项目 p2：车规芯片产品发布 ---------- */
  { id: 't20', title: '数据手册参数架构定稿', projectId: 'p2', status: '进行中', assignee: 'u4', creator: 'u1', followers: ['u1','u6'], due: { ts: D(2), isAllDay: false }, priority: '高', tags: ['Datasheet'], source: SRC.note('n2', 'b7'), desc: '把现有 9 个参数章节收敛为 6 个，需要给出旧版数据手册的迁移影响。', links: [{ kind: '执行依据', noteId: 'n2' }] },
  { id: 't21', title: '芯片框图与封装图 v3', projectId: 'p2', status: '待办', assignee: 'u3', creator: 'u1', due: { ts: D(4), isAllDay: false }, priority: '中', source: SRC.manual },
  { id: 't22', title: 'AEC-Q100 测试项走查', projectId: 'p2', status: '待办', assignee: 'u6', creator: 'u1', due: { ts: D(8), isAllDay: false }, priority: '低', source: SRC.manual },
  { id: 't23', title: '旧型号到新料号映射表', projectId: 'p2', status: '待办', assignee: 'u2', creator: 'u1', followers: ['u1'], due: { ts: D(-3), isAllDay: false }, priority: '中', source: SRC.manual, desc: '料号映射遗漏会直接影响客户 BOM 替换，产品发布前必须完成。' },
  { id: 't24', title: '产品页参数一致性核验', projectId: 'p2', status: '已完成', completedAt: D(-1, 14, 20), assignee: 'u6', creator: 'u1', due: { ts: D(-1), isAllDay: false }, source: SRC.manual },

  /* ---------- 项目 p3：客户样片验证 ---------- */
  {
    id: 't25', title: '完成 10 家客户样片验证', projectId: 'p3',
    status: '进行中', assignee: 'u4', creator: 'u1', followers: ['u1'],
    due: { ts: DA(12), isAllDay: true }, priority: '高', tags: ['客户验证'],
    source: SRC.manual,
    desc: '已按客户批次拆分，每批次单独跟踪样片、评估板、测试条件和问题闭环。',
  },
  { id: 't25a', parentId: 't25', title: '客户验证批次 A（1–4 家）', projectId: 'p3', status: '已完成', completedAt: D(-2, 18), assignee: 'u4', creator: 'u1', due: { ts: DA(-2), isAllDay: true }, source: SRC.manual },
  { id: 't25b', parentId: 't25', title: '客户验证批次 B（5–7 家）', projectId: 'p3', status: '进行中', assignee: 'u2', creator: 'u1', due: { ts: DA(5), isAllDay: true }, source: SRC.manual },
  { id: 't25c', parentId: 't25', title: '客户验证批次 C（8–10 家）', projectId: 'p3', status: '待办', assignee: 'u6', creator: 'u1', due: { ts: DA(11), isAllDay: true }, source: SRC.manual },

  { id: 't26', title: '样片验证方案 v2 评审', projectId: 'p3', status: '待办', assignee: 'u1', creator: 'u4', due: { ts: D(0, 16), isAllDay: false }, priority: '中', source: SRC.note('n3', 'b9'), links: [{ kind: '执行依据', noteId: 'n3' }] },
  { id: 't27', title: '客户验证报告初稿', projectId: 'p3', status: '待办', assignee: 'u4', creator: 'u1', due: { ts: D(14), isAllDay: false }, priority: '中', source: SRC.manual },
  { id: 't28', title: '寄送 20 套样片评估板', projectId: 'p3', status: '已完成', completedAt: D(-3, 10, 30), assignee: 'u2', creator: 'u1', source: SRC.manual },

  /* ---------- 我的待办（无项目，仅自己可见） ---------- */
  { id: 't29', title: '阅读两篇 RISC-V 低功耗设计论文', projectId: null, status: '待办', assignee: 'u1', creator: 'u1', due: { ts: D(2), isAllDay: false }, priority: '低', source: SRC.manual },
  { id: 't30', title: '整理下周技术委员会汇报提纲', projectId: null, status: '待办', assignee: 'u1', creator: 'u1', due: { ts: DA(5), isAllDay: true }, priority: '低', source: SRC.manual },

  /* ---------- 从 IM 消息创建的 peerup 原生任务 ---------- */
  { id: 't31', title: '补充 SPI 低温时序边界说明', projectId: 'p1', status: '待办', assignee: 'u4', creator: 'u1', due: { ts: D(3), isAllDay: false }, priority: '中', source: SRC.im(IM_SAMPLES.feishu), desc: '根据客户反馈补充数据手册说明，创建后由 peerup 维护状态。' },
  { id: 't32', title: '确认客户 B 样片收货地址与联系人', projectId: 'p3', status: '待办', assignee: 'u2', creator: 'u1', due: { ts: D(5), isAllDay: false }, priority: '中', source: SRC.im(IM_SAMPLES.wecom), desc: '从企业微信客户群消息创建，发货前完成确认。' },
];

/* 补齐默认字段 */
TASKS = TASKS.map((t) => ({
  parentId: null, followers: [], collaborators: [], tags: [], comments: [],
  links: [], desc: '', priority: null, due: null, completedAt: null,
  reminder: null, repeatRule: null, activity: [],
  ...t,
}));

/* ------------------------------------------------------------
   消息中心
   ------------------------------------------------------------ */

const MESSAGES = [
  { id: 'm1', kind: '提及', by: 'u2', at: D(-1, 16, 45), taskId: 't4', unread: true,
    text: '在任务评论中提到了你：「销售希望把『低功耗』放在第一卖点，和当前按算力优先的排序不一样，需要拉齐一下。」' },
  { id: 'm2', kind: '审批', by: 'u5', at: D(0, 9, 12), taskId: 't17', unread: true,
    text: '工作流「量产发布审批流」执行到人工节点，等待你签字确认。' },
  { id: 'm3', kind: '逾期', by: null, at: D(0, 8, 0), taskId: 't1', unread: true,
    text: `你关注的任务已逾期 2 天，负责人：${USERS.u3.name}。` },
  { id: 'm4', kind: '完成', by: 'u4', at: D(-2, 18, 5), taskId: 't25a', unread: false,
    text: '完成了子任务，「完成 10 家客户样片验证」的进度更新为 1/3。' },
  { id: 'm5', kind: '指派', by: 'u4', at: D(-1, 9, 40), taskId: 't26', unread: false,
    text: '把任务指派给了你，截止时间为今天 16:00。' },
];
