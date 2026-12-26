export const examples = {
  core: {
    name: '广泛事件', to: '/learn/wide-events',
    useCase: '查找失踪的客服工单',
    answer: '在每个请求上记录订单 ID。查明包裹停滞的原因，也弄清楚为什么客服一直没收到工单。',
    evidence: ['订单 ord_8812', '滞留在配送站', 'POST /api/tickets  403'],
  },
  ai: {
    name: 'AI 追踪', to: '/use-cases/ai-sdk/overview',
    useCase: '核实助手的操作',
    answer: '对照回复与工具调用记录。工具调用失败后，助手却承诺已创建工单。',
    evidence: ['POST /api/assistant  200', 'trackOrder   182ms  OK', 'openTicket    47ms  失败'],
  },
  audit: {
    name: '审计日志', to: '/use-cases/audit/overview',
    useCase: '查看谁更改了角色',
    answer: '根据被拒绝请求中的机器人 ID，找到更改其角色的管理员和对应原因。',
    evidence: ['member.role  bot_7', '编辑者 → 查看者', '由 Theo Martin 更改'],
  },
  drains: {
    name: 'Drains', to: '/extend/drain-pipeline',
    useCase: '将错误发送到 Sentry',
    answer: '为每个服务选择要接收的日志。只将错误发送到 Sentry，同时在本地保留完整副本。',
    evidence: ['Axiom 所有事件', 'Sentry 错误', '.evlog/logs  all events'],
  },
  agent: {
    name: '编程智能体', to: '/cli/logs',
    useCase: '统计被拒绝的工单请求',
    answer: '编程智能体可以按工作区和机器人 ID 筛选本地事件，统计被拒绝的请求。',
    evidence: ['evlog logs', 'Acme 中的 403 事件 19 次', '来自 bot_7 17 次'],
  },
  signals: {
    name: 'Signals', to: '/use-cases/signals/overview',
    useCase: '标记误导性回复',
    answer: '让模型找出工具调用失败后仍然声称成功的回复，即使聊天请求返回了 200。',
    evidence: ['POST /api/assistant  200', 'openTicket 调用失败', 'silent-failure  true'],
  },
  sampling: {
    name: '采样', to: '/learn/sampling',
    useCase: '减少日志量',
    answer: '只记录部分成功请求，同时保留所有错误和慢响应。',
    evidence: ['正常请求 10%', '错误 100%', '至少 1 秒 100%'],
  },
  pr: {
    name: '拉取请求', to: '/cli/ci',
    useCase: '检查拉取请求中遗漏的日志',
    answer: '让 evlog 在每个拉取请求中检查需要记录日志的路由，例如没有审计轨迹的角色变更操作。',
    evidence: ['evlog map', 'auth.roles.bulk  20/100', '缺少 log.audit()'],
  },
  onboard: {
    name: '智能体设置', to: '/cli/init',
    useCase: '让智能体学会记录日志',
    answer: '安装 evlog，为编程智能体提供记录请求和解释错误的说明。',
    evidence: ['npx evlog init', '规则 AGENTS.md', '日志 .evlog/logs'],
  },
}
