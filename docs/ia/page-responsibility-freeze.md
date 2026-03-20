# OpenClaw Console 页面职责冻结清单

- 时间：2026-03-20
- 状态：冻结第一版
- 目的：避免页面职责继续漂移，统一后续开发、文档、命名和验收口径。

## 总原则
- 基站固定为 `abhi1693/openclaw-mission-control`
- 首页固定为 `Dashboard` 控制中心
- 页面优先表达“状态判断 + 下一步动作”，不是纯对象 CRUD
- `Star Office` 已移出当前主线，不再占用首页职责

## Dashboard
### 页面定位
- 控制中心首页
- 用户打开后 3 秒内完成系统状态判断

### 页面职责
- 展示当前系统总体健康态
- 展示任务态势与当前重点
- 展示员工 / Agent 工作态
- 展示执行板与当前实施路线
- 提供进入 Agents / Gateways / Activity / Tasks 详情的第一跳

### 必须承载的模块
- KPI 总览
- Workload
- Gateway Health
- Current Focus
- TaskRail
- StaffOverview
- ExecutionBoard
- BuildRoadmap

### 不负责的内容
- 不承担完整对象管理表格职责
- 不承担深度日志筛查职责
- 不承担配置修改职责

## Agents
### 页面定位
- 员工 / Agent 一览页
- 从“agent 对象列表”升级为“团队工作态页面”

### 页面职责
- 回答“谁在线、谁在忙、谁异常、谁空闲”
- 展示 Agent 与 board / session / 最近活动的关联
- 允许进入单 Agent 明细或关联任务
- 保留必要的创建、删除等管理动作，但不以 CRUD 叙事为主

### 优先展示内容
- AgentCardsOverview
- 状态分布
- 最近活跃 / 长时间未更新 / 未绑定会话
- 关联 board 与 session 信息

### 不负责的内容
- 不承担系统首页总览职责
- 不承担网关管理职责

## Gateways
### 页面定位
- 节点 / Gateway 运行态页面
- 从“gateway 列表”升级为“连接与运行状态页”

### 页面职责
- 回答“哪些 gateway 可用、哪些配置缺失、哪些需要排查”
- 展示 gateway 与 workspace / board / 更新时间的关系
- 提供新增、删除等必要管理动作
- 为后续节点页与任务链路页提供入口

### 优先展示内容
- GatewayOpsSummary
- Gateway 列表
- 配置完整度
- 最近更新时间
- 后续可扩展的节点健康信息

### 不负责的内容
- 不承担任务执行时间轴
- 不承担审批流主视图

## Activity
### 页面定位
- 日志 / 告警观察位
- 当前阶段先保留活动流能力，逐步演化为告警与日志页

### 页面职责
- 聚合跨 board 的任务、审批、Agent、聊天命令等活动流
- 为异常定位提供最近上下文
- 逐步加入异常聚类、时间过滤、任务回跳、节点回跳

### 优先展示内容
- ActivityOpsSummary
- 实时活动流
- 任务事件
- 审批事件
- Agent 上下线与状态变化
- Board chat / command 事件

### 不负责的内容
- 不承担 Dashboard 的总控摘要
- 不承担 Gateway 的配置管理

## 后续补位页面
### Tasks / Sessions
- 负责任务链路、时间轴、失败原因、输入输出、会话关系
- 当前作为下一阶段重点补位对象

### Logs / Alerts
- 长期应从 `Activity` 演进拆出或强化
- 负责结构化日志、异常聚类、告警筛查

### Settings / Permissions
- 当前只保留入口骨架
- 后置到治理阶段

## 冻结命名
- `Dashboard`：控制中心首页
- `Agents`：员工 / Agent 一览
- `Gateways`：节点 / Gateway 运行态
- `Activity`：日志 / 告警观察位

## 验收口径
- 任何新改动都要先回答：这个页面职责有没有变宽、变歪、变回 CRUD 叙事
- 新模块如果无法归入以上职责，应先补文档再落代码
