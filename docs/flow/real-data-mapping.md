# Real Data Mapping

## 已接真实数据
- `metrics`: 首页 KPI、throughput、pending approvals
- `agents`: 在线 Agent 数、Agent 列表来源
- `boards`: 网关目标解析、任务归属基础对象
- `activity`: Recent Activity、Activity Feed
- `gateways status`: 网关连通性、会话概况

## 当前为派生展示的数据
- `operatorSummary`: 由网关状态、待审批数、错误率组合生成
- `Current Judgment`: 由 gateway status 派生
- `活跃会话`: 由 gateway sessionsCount 与 session 列表派生

## 下一步待补真实数据映射
- 节点统一视图：当前缺独立 nodes 对象，暂由 agents + gateways 组合代管
- 告警统一对象：当前缺 alerts 专属对象，暂由 activity + approvals + error rate 代管
- 任务会话联动：需继续读 boards/tasks/task detail 查询逻辑
