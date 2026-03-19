# Round 1–5 Execution Plan

## Round 1
- 抽离 dashboard 派生逻辑
- 建立 `lib/dashboard/*` 目录
- 页面继续消费真实接口，但不再在页面里堆满状态推导

## Round 2
- 统一 Mission Control 状态域
- 建立共用 selector
- 核清 5 个关键事实：节点主对象、任务-会话链、首页判断口径、Activity 边界、Board-centric 边界

## Round 3
- dashboard 改造成统一状态消费页
- Activity / Agents / Gateways 开始复用同一判断口径
- 首页中区改成“状态 / 阻塞 / 动作”三栏

## Round 4
- 引入快照 + 增量流统一管线
- 把 Activity 从单页 feed 升级成全局实时事件源
- 节点/任务/会话页面共享实时状态

## Round 5
- 测试与收口
- 对齐飞书汇报卡片模板
- 到可汇报节点后发飞书卡片
