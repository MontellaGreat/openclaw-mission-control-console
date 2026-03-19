# Live Store Plan

## 当前现状
- `activity/page.tsx` 已经自己承担快照、SSE、去重、排序、深链定位
- `boards/[boardId]/page.tsx` 也有自己的一套实时流和 feed 逻辑
- `dashboard/page.tsx` 当前只消费查询结果，尚未接统一实时状态

## 下一轮目标
- 把 Activity 里的 feed 选择器先抽一层，不先硬上全局 store
- 先完成‘统一事件选择器’和‘页面共享事件标签/近期事件’
- 再决定是否进入真正的 `live-store / stream-reducer` 重构

## 原则
- 先收拢纯函数和选择器
- 再合并订阅与 reducer
- 避免一把把 Activity 和 Board 页全部推倒重来
