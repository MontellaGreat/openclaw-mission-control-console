# Page Scope Round 2

## 总览页
- 目标：3 秒判断系统是否健康，10 秒明确下一步动作
- 数据源：metrics / agents / gateways / activity / approvals
- 表达：结论区 + 状态卡 + 三栏中区 + 会话/事件下区

## 节点与设备页（基于 Agents / Gateways 先代管）
- 目标：先用 Agents + Gateways 组合表达“节点/执行面”
- 数据源：agents / gateways
- 表达：Agent 状态表、网关状态表、后续再升级成节点统一视图

## 日志与告警页（先依托 Activity）
- 目标：先把 Recent Activity 升级成可用日志入口
- 数据源：activity stream
- 表达：事件流、按事件类型分层、后续再加聚类

## 任务与会话页
- 目标：先依托 Boards / Tasks / Sessions 提供追踪入口
- 数据源：boards / tasks / gateway sessions
- 表达：任务负载、运行中任务、最近会话
