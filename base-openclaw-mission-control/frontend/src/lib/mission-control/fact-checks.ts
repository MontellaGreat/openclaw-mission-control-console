import type { MissionControlFactCheck, MissionControlNavigationMode } from "./types";

export const missionControlFactChecks: MissionControlFactCheck[] = [
  {
    key: "node-object",
    question: "节点与设备页当前以什么真实对象为主？",
    currentAnswer: "V1 暂时没有独立 nodes 对象，当前只能由 agents + gateways 组合代管。",
    impact: "决定导航命名、列表字段和详情页主对象。",
  },
  {
    key: "task-session-link",
    question: "任务与会话是否已经形成可点击的真实链路？",
    currentAnswer: "当前已有 gateway sessions 与 task/activity，但仍缺稳定的一跳闭环。",
    impact: "决定任务与会话页是做真联动，还是先做并列入口。",
  },
  {
    key: "overview-judgment",
    question: "首页 3 秒判断状态的依据是否稳定？",
    currentAnswer: "当前主要基于 metrics、gateways status、approvals、activity 组合推导。",
    impact: "决定首页判断口径放前端派生还是后端聚合。",
  },
  {
    key: "activity-boundary",
    question: "Activity 能否承担日志与告警页？",
    currentAnswer: "当前更接近事件流，离完整告警对象仍有距离。",
    impact: "决定 V1 叫日志告警页还是事件与告警页。",
  },
  {
    key: "navigation-mode",
    question: "控制台是 Board-centric 还是 operator-centric？",
    currentAnswer: "基座明显偏 Board-centric，但新控制台首页已经朝 operator 总览演进。",
    impact: "决定后续导航和页面壳层是重组还是新增。",
  },
];

export const missionControlNavigationMode: MissionControlNavigationMode = "hybrid";
