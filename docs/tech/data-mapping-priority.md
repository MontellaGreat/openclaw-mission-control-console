# OpenClaw Console 真实数据映射优先级表

- 状态：第二版
- 时间：2026-03-20
- 目标：明确 `Dashboard / Agents / Gateways / Activity` 从 seed 展示推进到真实接线时，先接什么、为什么先接、落到哪里。

## 优先级判断原则
- 先接能直接影响“系统判断”的数据
- 先接已有 API / stream 能稳定拿到的数据
- 先接跨页面可复用的数据层
- 后接装饰性指标与衍生分析

## P0：必须先打通
### 1. Dashboard KPI
| 页面 | 模块 | 字段 | 当前状态 | 数据来源 | 备注 |
|---|---|---|---|---|---|
| Dashboard | KPI | onlineAgents | 已部分真实 | `agents` / agent stream | 首页第一判断位 |
| Dashboard | KPI | tasksInProgress | 已部分真实 | `tasks` / board snapshot / task stream | 任务态势核心 |
| Dashboard | KPI | pendingApprovals | 已部分真实 | `approvals` / board snapshot / approval stream | 风险与待处理核心 |
| Dashboard | KPI | activeSessions | 暂保守 | gateway / board snapshot / 后续 session 来源 | 先保留保守值，可后补 |

### 2. Dashboard 主面板
| 页面 | 模块 | 字段 | 当前状态 | 数据来源 | 备注 |
|---|---|---|---|---|---|
| Dashboard | StaffOverview | agents, status, current load, latest activity | 部分真实 | `agents` + `activity` + board snapshot | 员工一览是首页灵魂模块 |
| Dashboard | TaskRail | live tasks, blocked tasks, task summaries | 部分真实 | `tasks` + `activity` + task stream | 决定首页是否真有控制感 |
| Dashboard | Workload / Gateway / Focus | summary rows | 混合态 | 统一 selector 层 | 应逐步淘汰纯 seed 文案 |

### 3. Activity 事件流
| 页面 | 模块 | 字段 | 当前状态 | 数据来源 | 备注 |
|---|---|---|---|---|---|
| Activity | Feed | task events | 真实 | `activity` + task stream | 已是核心真实链路 |
| Activity | Feed | approvals | 真实 | approval stream + snapshot | 已可做排查入口 |
| Activity | Feed | board chat / commands | 真实 | board memory stream | 已形成上下文线索 |
| Activity | Feed | agent online/offline/updated | 真实 | agent stream | 已形成运行态事件 |

## P1：下一轮最该推进
### 4. Agents 页面
| 页面 | 模块 | 字段 | 当前状态 | 数据来源 | 备注 |
|---|---|---|---|---|---|
| Agents | AgentCardsOverview | 状态分布、忙闲分层、当前任务数 | 部分真实 | `agents` + `boards` + `tasks` | 需要更强工作态表达 |
| Agents | AgentsTable | name/status/board/last_seen | 真实基础 | `agents` + `boards` | 已有对象层，需强化解释语义 |
| Agents | 详情联动 | recent activity / related tasks | 未成型 | `activity` + `tasks` | 下一阶段重点 |

### 5. Gateways 页面
| 页面 | 模块 | 字段 | 当前状态 | 数据来源 | 备注 |
|---|---|---|---|---|---|
| Gateways | GatewayOpsSummary | gateway health, usage, stale nodes | 初步真实 | `gateways` | 还缺运行态层 |
| Gateways | GatewaysTable | name/workspace/updated_at | 真实基础 | `gateways` | 对象层已够，状态层不足 |
| Gateways | 运行态补充 | connection status / assigned boards / recent issues | 未成型 | `gateways` + `boards` + `activity` | 要补成真正节点页 |

## P2：完成控制中心闭环
### 6. Dashboard 与 Activity 深钻取
| 页面 | 模块 | 字段 | 当前状态 | 数据来源 | 备注 |
|---|---|---|---|---|---|
| Dashboard | failed tasks | latest failures / reason summary | 待增强 | `activity` + `tasks` | 直接影响异常定位速度 |
| Dashboard | pending work | approvals / blocked items | 待增强 | `approvals` + `tasks` | 和执行板结合 |
| Activity | filtering | by board / event / time / task | 部分具备 | URL + feed + API | 要把观察位做成排查位 |
| Activity | clustering | alert groups / repeated failures | 未做 | `activity` 聚合层 | 可后补 |

### 7. 会话与成本层
| 页面 | 模块 | 字段 | 当前状态 | 数据来源 | 备注 |
|---|---|---|---|---|---|
| Dashboard | active sessions / throughput | 保守值 | 待定 | 需补 session 对象来源 | 暂不是阻塞项 |
| 后续页 | token usage / ranking / event log | 未做 | 待定 | metrics / usage 层 | 属于运营增强层 |

## 实施顺序建议
1. 先收紧 `Dashboard` selector，减少纯 seed 文案
2. 再把 `Agents` 的卡片总览接出“忙闲/负载/最近动作”
3. 再把 `Gateways` 补成带运行态判断的节点页
4. 最后做 `Activity` 的过滤、聚类、异常观察增强

## 需要统一的数据层
- `dashboard selectors`：统一产出 KPI、summary rows、staff summaries、task summaries
- `activity selectors`：统一产出事件标签、事件语义、失败原因摘要
- `agent status selectors`：统一在线/忙碌/离线/异常判断
- `gateway selectors`：统一网关健康、陈旧、风险判断

## 风险提醒
- 如果继续大量使用 seed 文案，会让页面看起来像真系统，但判断不可依赖
- 如果只补表格字段，不补状态语义，控制中心气质会退回 CRUD 平台
- 如果不先冻结 selector 层，后面每页都会重复写一套判断逻辑

## 下一步建议
1. 先检查 `lib/dashboard/*` 和 `lib/mission-control/*` 的 selector 是否已足够承接 P0/P1
2. 优先补 `Agents` 工作态聚合逻辑
3. 再补 `Gateways` 运行态判断逻辑
