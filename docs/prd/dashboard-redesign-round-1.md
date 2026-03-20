# Dashboard Redesign Round 1

## 目标
- 在不破坏基座对象模型的前提下，把首页从通用平台仪表盘，改成更像 OpenClaw 控制台首页。
- 第一轮只做首页信息架构重排，不动后端 schema。

## 第一轮改造范围
- Hero 区改为结论式总览
- 指标卡改为：节点在线、运行任务、异常告警、待审批
- 中部改为：系统健康、任务队列、待处理事项
- 下部改为：活跃会话、最近事件、关键对象入口

## 2026-03-20 续推进展
- `dashboard` 首页已从纯 `dashboardSeed` 静态展示，切到“真实数据优先、缺口降级”的接线方式。
- 当前真实来源：`boards`、`agents`、`gateways`、`activity`，以及按 board 聚合的 `snapshot`。
- Hero、核心指标卡、Workload / Gateway / Current Focus 三块信息摘要已改为基于真实 query 推导。
- `TaskRail` 已改为优先展示真实任务；无数据时才回退到占位任务。
- `StaffOverview` 已改为优先展示真实 agents；角色、任务摘要、最后更新时间不足时走降级显示。
- 本轮仍未完成：gateway session 级活跃会话真实接线、日志异常聚类、节点详情抽屉。

## 不在本轮处理
- 节点详情页重构
- 日志页聚类
- Token 日历
- Staff / Agent 运营视图

## 改造原则
- 优先复用现有 metrics、activity、agents、gateways 数据
- 先做布局与文案重组，不做重后端依赖的新指标
- 所有新增模块都要能退回基座数据模型
