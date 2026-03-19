# Local Run Notes

## 当前阻塞
- `npm install` 默认会触发 Cypress 二进制下载，当前环境下载失败。

## 处理策略
- 使用 `CYPRESS_INSTALL_BINARY=0 npm install` 跳过 Cypress 桌面二进制安装
- 先把前端开发依赖装齐，用于 `next dev` / 基础类型检查 / 页面验证
- E2E 相关能力后补，不影响当前控制台前端重构

## 当前目标
- 先确保本地前端能启动
- 再验证 dashboard / agents / gateways 的改造没有直接报错
