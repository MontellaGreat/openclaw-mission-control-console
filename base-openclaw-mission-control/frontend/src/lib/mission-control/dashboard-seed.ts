export const dashboardSeed = {
  metrics: {
    onlineAgents: 6,
    runningTasks: 14,
    pendingApprovals: 3,
    activeSessions: 9,
  },
  workload: [
    { label: "当前状态", value: "控制中心主面板" },
    { label: "本轮重点", value: "首页纠偏 + 数据接线预备" },
    { label: "下一步", value: "节点、任务、日志三页继续切片" },
  ],
  gateway: [
    { label: "Mission Control API", value: "在线" },
    { label: "Star Office", value: "在线" },
    { label: "公网 Nginx", value: "在线" },
  ],
  focus: [
    { label: "首页主位", value: "控制中心面板" },
    { label: "Star Office", value: "独立页 + 面板嵌入" },
    { label: "当前阶段", value: "从方案进入真实前端切片" },
  ],
};
