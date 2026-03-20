# OpenClaw Console 真实数据映射优先级

- 时间：2026-03-20
- 状态：第一版
- 目标：把 `Dashboard / Agents / Gateways / Activity` 从 seed 展示逐步推进到真实状态接线。

## 总原则
- 优先接“判断系统状态最关键”的字段
- 优先复用现有 API / stream / snapshot，不轻易改 schema
- 先做读链路闭环，再补写操作与高级筛选

## P0 - 必须先打通
### Dashboard
| 模块 | 目标字段 | 当前状态 | 推荐来源 | 说明 |
|---|---|---|---|---|
| KPI | 在线 Agent 数 | 已部分真实 | `agents` | 直接基于 agent status 聚合 |
| KPI | 运行任务数 | 已部分真实 | `tasks` / board snapshot | 统一 running / queued / blocked 口径 |
| KPI | 待审批数 | 已部分真实 | `approvals` / board snapshot | 按 board 聚合 |
| KPI | 活跃会话数 | 保守估算 | gateway / board snapshot | 先定义临时统计口径 |
| TaskRail | 最近任务态势 | 已部分真实 | `tasks stream` | 优先显示进行中 / 失败 / 待处理 |
| StaffOverview | 员工工作态 | 已部分真实 | `agents` + `activity` | 展示状态、board、session、最近活动 |

### Agents
| 模块 | 目标字段 | 当前状态 | 推荐来源 | 说明 |
|---|---|---|---|---|
| 卡片 | status | 真实 | `agents` | 在线 / working / busy / offline 统一映射 |
| 卡片 | board_id | 真实 | `agents` | 先保留 ID，后续映射 board 名 |
| 卡片 | openclaw_session_id | 真实 | `agents` | 用于识别是否绑定会话 |
| 卡片 | updated_at / last_seen_at | 真实 | `agents` | 用于识别长时间未更新 |
| 卡片 | 最近活动摘要 | 缺失 | `activity` | 下一步补充到卡片或抽屉 |

### Gateways
| 模块 | 目标字段 | 当前状态 | 推荐来源 | 说明 |
|---|---|---|---|---|
| 摘要 | 总 gateway 数 | 真实 | `gateways` | 已可用 |
| 摘要 | 配置完整度 | 缺失 | `gateways` | 可根据关键字段是否为空给出判断 |
| 摘要 | 最近更新时间 | 真实 | `gateways` | 用于发现陈旧连接 |
| 列表 | workspace_root / name / updated_at | 真实 | `gateways` | 当前已具备 |

### Activity
| 模块 | 目标字段 | 当前状态 | 推荐来源 | 说明 |
|---|---|---|---|---|
| Feed | 任务事件 | 真实 | `activity` + `tasks stream` | 当前核心主链已具备 |
| Feed | 审批事件 | 真实 | `approvals stream` | 当前已具备 |
| Feed | Agent 变化 | 真实 | `agents stream` | 当前已具备 |
| Feed | Board chat / command | 真实 | `board memory stream` | 当前已具备 |
| Feed | 任务 / board 回跳 | 已部分真实 | route params | 继续校准跳转稳定性 |

## P1 - 第二阶段补强
### Dashboard
- 健康时间线：优先从 `activity` 聚合异常事件
- 最近失败任务：从 `tasks` + `activity` 组合失败原因摘要
- Current Focus：从真实任务与异常聚类中生成，不再只靠 seed

### Agents
- board 名称映射：`boards`
- 状态分布统计：基于 `agents` 实时聚合
- 最近活动摘要：`activity`
- 长时间无心跳 / 未绑定 session 的显式标记

### Gateways
- board 关联数
- 最近任务触达情况
- 可疑 gateway 标记（长时间未更新、名称缺失、路径异常）

### Activity
- 时间过滤
- 事件类型过滤
- 异常聚类
- 失败任务直达

## P2 - 后续扩展
- token usage / ranking / event log 运营层
- tasks / sessions 详情时间轴
- logs / alerts 独立强化页
- 节点资源状态、CPU / memory / network 等细粒度指标

## 当前建议实施顺序
1. Dashboard 的 KPI / TaskRail / StaffOverview 真数据口径统一
2. Agents 卡片补最近活动摘要与 board 名称映射
3. Gateways 补配置完整度与风险标记
4. Activity 补过滤与异常聚类
5. 再推进 Tasks / Sessions 深链路
