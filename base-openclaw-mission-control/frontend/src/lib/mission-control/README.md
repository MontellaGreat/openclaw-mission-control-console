# Mission Control State Layer

这一层用于把控制台页面里的运行态数据、派生判断、实时事件归拢到统一位置。

当前已包含：
- `types.ts`：关键事实与导航模式类型
- `fact-checks.ts`：当前五个关键事实判断
- `selectors.ts`：共用计数与压力选择器
- `dashboard-summary.ts`：首页判断摘要
- `use-dashboard-state.ts`：dashboard 派生状态 hook
- `use-dashboard-realtime.ts`：dashboard 真实数据收口层，统一加载 boards / agents / gateways / activity / board snapshots / gateway status
- `activity-selectors.ts`：事件流选择器
- `agent-selectors.ts`：Agent 列表选择器
- `gateway-selectors.ts`：Gateway 列表选择器

原则：
- 先统一状态源，再做页面差异化
- 页面消费 selector，不在页面内部重复发明判断口径
