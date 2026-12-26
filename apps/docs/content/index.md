---
title: evlog | 为你和你的智能体提供可观测性
description: evlog 是一个 TypeScript 可观测性库，每个请求记录一个广泛事件。了解生产环境中发生的事情，在合并前发现缺失的日志。
navigation: false
seo:
  title: "evlog：基于广泛事件的 TypeScript 可观测性库"
  description: "evlog 是一个基于广泛事件的 TypeScript 可观测性库，支持结构化错误、审计日志和 drain。与你的智能体一起调试生产环境。"
---

evlog 是一个基于[广泛事件](/learn/wide-events)的 TypeScript 可观测性库。每个请求或任务只发送一个结构化事件，其中包含你在整个过程中添加的上下文。它还支持[结构化错误](/learn/structured-errors)、[审计日志](/use-cases/audit/overview)、AI SDK 追踪、采样、脱敏，以及将事件发送到 Axiom、Sentry、OpenTelemetry 等后端的 [drain](/extend/drain-pipeline)。可集成 Nuxt、Next.js、SvelteKit、Nitro、TanStack Start、Hono、Express、NestJS 和[其他框架](/integrate/frameworks/overview)。

“我的订单到哪了？一直没人回复我。”聊天请求返回了 `200 OK`，助手也承诺会创建工单。客服却找不到它。

## 助手真的创建工单了吗？

每个处理程序都通过 `log.set()` 将订单 ID 添加到自己的[广泛事件](/learn/wide-events)中。搜索 `ord_8812` 就能看到事情的经过。

- `GET /api/tracking` 返回 `200`。配送站需要公寓门牌号。
- `POST /api/tickets` 返回 `403`。机器人只有读取权限。
- `POST /api/assistant` 返回 `200`。助手说“我已经创建了工单。”
- 两小时后，`POST /api/tickets` 返回 `201`。客服创建了 #421 号工单。

工单处理程序使用 `createError()` 在[结构化错误](/learn/structured-errors)中提供 `why` 和 `fix`。启用输出捕获和[工具调用追踪](/use-cases/ai-sdk/overview)，就能将回复与失败的 `openTicket` 调用进行比较。

角色处理程序通过 `log.audit()` 记录了这次变更。在[审计轨迹](/use-cases/audit/overview)中搜索 `bot_7`，就能看到谁把它的角色从编辑者改成了查看者。现在，客服可以直接向客户询问缺失的公寓门牌号，无需让他们再把整件事复述一遍。

## 还有谁受到了影响？

配置 [drain](/extend/drain-pipeline) 将错误发送到 Sentry Logs，并将事件保存在本地。使用 [`evlog logs`](/cli/logs) 按工作区和操作人筛选本地文件。在这个例子中，记录的 19 次拒绝访问中有 17 次来自机器人。

使用 [Signals](/use-cases/signals/overview) 询问模型，哪些回复在工具调用失败后仍承诺创建工单。即使[采样](/learn/sampling)会丢弃此次聊天，`keep` 阈值设为 `0.8` 也可以保留置信度为 `0.93` 的肯定判定。

## 新增路由时能发现这个问题吗？

[在 CI 中运行 `evlog map`](/cli/ci)，标记新增的批量更改角色路由中缺失的审计日志。当项目得分低于你设置的阈值时，可用 `min-score` 让检查失败。

从上次需要调试的路由开始。在应用中运行 [`npx evlog init`](/cli/init)，选择[框架集成](/integrate/frameworks/overview)，然后按[快速开始](/start/quick-start)记录你当时需要的字段。
