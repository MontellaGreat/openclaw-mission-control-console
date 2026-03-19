import type { MissionControlFactCheck } from "./types";

export function buildOperatorSummary(args: {
  connectedGateways: number;
  totalGateways: number;
  pendingApprovals: number;
  errorRate: number;
}) {
  const { connectedGateways, totalGateways, pendingApprovals, errorRate } = args;
  if (totalGateways > 0 && connectedGateways === 0) {
    return "网关未连通，当前优先检查连接与配置。";
  }
  if (pendingApprovals > 0) {
    return `当前有 ${pendingApprovals} 个待审批事项，优先解除阻塞。`;
  }
  if (errorRate > 0) {
    return "近期存在异常波动，建议优先查看最近事件与失败任务。";
  }
  return "系统整体稳定，可以继续查看任务流、节点与会话状态。";
}

export function buildFactCheckSummary(facts: MissionControlFactCheck[]) {
  return facts.map((item) => `${item.question}：${item.currentAnswer}`).join("\n");
}
