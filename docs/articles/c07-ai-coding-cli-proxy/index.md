---
title: Claude Code、Codex CLI、Cursor 终端代理配置指南
description: 解决 AI 编程 IDE 与命令行 Agent 不走普通系统代理的常见问题，涵盖 TUN 模式与环境变量配置。
updatedAt: 2026-12-21
---

# Claude Code、Codex CLI、Cursor 终端代理配置指南

> **直接回答**：终端工具与部分桌面 AI IDE 不会自动跟随浏览器系统代理，开启客户端 TUN 模式或配置 `HTTP_PROXY` 最有效。

*所属板块：C 类深度指南 · 最后核验与更新：2026-12-21*

## 方案一：开启 TUN 模式（推荐）

在 Clash Verge Rev 或 FlClash 中打开 TUN 虚拟网卡，系统后台与 CLI 请求会统一按规则分流。

## 方案二：终端临时环境变量

在 PowerShell 中设置 `$env:HTTP_PROXY` 与 `$env:HTTPS_PROXY` 指向客户端本地混合端口。

## 常见问题（FAQ）

- **开启 TUN 会影响国内速度吗？** 在规则模式下不会，国内域名依旧直连。

## 相关专题与内链

- [AI工具库（36款）](/ai/)
- [故障排查中心](/tutorials/)
