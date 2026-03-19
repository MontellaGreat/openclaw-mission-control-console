# OpenClaw Console 数据映射表（第一版）

## 首页总览
| 模块 | 字段 | 来源 API / 对象 | 说明 |
|---|---|---|---|
| KPI | onlineNodes | agents / gateways | 在线节点数 |
| KPI | runningTasks | tasks | 运行中任务数 |
| KPI | blockedTasks | tasks | 堵塞/失败待处理任务 |
| KPI | recentAlerts | activity / approvals | 最近异常/待处理数 |
| 健康时间线 | healthEvents | activity / metrics | 系统健康趋势 |
| 实时任务队列 | liveTasks | tasks | 最近任务队列 |
| 待处理事项 | pendingApprovals | approvals | 待审批项 |
| 最近失败任务 | failedTasks | tasks / activity | 最近失败任务列表 |
| 员工一览 | agentsSummary | agents / activity | Agent 状态、当前任务、最近活动 |

## 节点与设备页
| 模块 | 字段 | 来源 API / 对象 | 说明 |
|---|---|---|---|
| 列表 | agentName | agents | 节点/Agent 名称 |
| 列表 | status | agents heartbeat | 在线/忙碌/异常 |
| 列表 | currentTaskCount | tasks | 当前任务数 |
| 列表 | lastHeartbeat | agents heartbeat | 最近心跳 |
| 列表 | resourceUsage | metrics | 资源占用 |
| 详情抽屉 | recentLogs | activity / logs | 最近异常或日志 |

## 任务与会话页
| 模块 | 字段 | 来源 API / 对象 | 说明 |
|---|---|---|---|
| 任务列表 | taskStatus | tasks | 状态 |
| 任务列表 | source | tasks | 来源 |
| 任务详情 | timeline | tasks / activity | 执行时间轴 |
| 任务详情 | errorSummary | tasks / activity | 错误摘要 |
| 会话列表 | sessionState | sessions-like object | 会话状态 |

## 日志与告警页
| 模块 | 字段 | 来源 API / 对象 | 说明 |
|---|---|---|---|
| 告警聚类 | alertGroup | activity / metrics | 异常分类 |
| 日志流 | logEntries | activity / logs | 结构化日志 |
| 过滤器 | nodeId/taskId/time | agents/tasks/activity | 多维筛选 |
