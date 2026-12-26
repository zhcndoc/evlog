export interface DrainEntry {
  id: string
  name: string
  /** The entry point the factory is imported from. */
  entry: string
  factory: string
  /** Environment variables the drain needs, with a placeholder value. */
  env: [string, string][]
  /** One line on what the destination is good at. */
  note: string
  to: string
  group: 'Hosted' | 'OpenTelemetry' | 'Your own'
}

/** Every drain that ships with evlog, as the Drains overview lists them. Values come from the adapters. */
export const drains: DrainEntry[] = [
  { id: 'axiom', name: 'Axiom', entry: 'evlog/axiom', factory: 'createAxiomDrain', env: [['AXIOM_API_KEY', 'xaat-...'], ['AXIOM_DATASET', 'my-app']], note: '无需定义模式，数据到达后即可查询任意字段', to: '/drains/axiom', group: 'Hosted' },
  { id: 'posthog', name: 'PostHog', entry: 'evlog/posthog', factory: 'createPostHogDrain', env: [['POSTHOG_API_KEY', 'phc_...']], note: '在用户资料和会话回放旁查看日志', to: '/drains/posthog', group: 'Hosted' },
  { id: 'sentry', name: 'Sentry', entry: 'evlog/sentry', factory: 'createSentryDrain', env: [['SENTRY_DSN', 'https://key@o0.ingest.sentry.io/0']], note: '记录日志，并为每个服务端错误创建一个问题', to: '/drains/sentry', group: 'Hosted' },
  { id: 'datadog', name: 'Datadog', entry: 'evlog/datadog', factory: 'createDatadogDrain', env: [['DD_API_KEY', '...'], ['DD_SITE', 'datadoghq.com']], note: '将字段转换为可用于分面筛选的日志属性', to: '/drains/datadog', group: 'Hosted' },
  { id: 'better-stack', name: 'Better Stack', entry: 'evlog/better-stack', factory: 'createBetterStackDrain', env: [['BETTER_STACK_API_KEY', '...']], note: '每个字段对应一列，可用于筛选和制图', to: '/drains/better-stack', group: 'Hosted' },
  { id: 'otlp', name: 'OTLP', entry: 'evlog/otlp', factory: 'createOTLPDrain', env: [['OTEL_EXPORTER_OTLP_ENDPOINT', 'http://localhost:4318']], note: '支持任意收集器，如 Grafana、Honeycomb、New Relic', to: '/drains/otlp', group: 'OpenTelemetry' },
  { id: 'hyperdx', name: 'HyperDX', entry: 'evlog/hyperdx', factory: 'createHyperDXDrain', env: [['HYPERDX_API_KEY', '...']], note: '通过 OTLP 接入云端或自托管实例', to: '/drains/hyperdx', group: 'OpenTelemetry' },
  { id: 'sazabi', name: 'Sazabi', entry: 'evlog/sazabi', factory: 'createSazabiDrain', env: [['SAZABI_INTAKE_URL', 'https://key.us-west-2.intake.sazabi.com']], note: '通过 OTLP 发送到日志流，URL 本身即凭据', to: '/drains/sazabi', group: 'OpenTelemetry' },
  { id: 'loki', name: 'Grafana Loki', entry: 'evlog/loki', factory: 'createLokiDrain', env: [['LOKI_ENDPOINT', 'http://localhost:3100']], note: '少量标签加上完整的 JSON 事件', to: '/drains/loki', group: 'Your own' },
  { id: 'clickhouse', name: 'ClickHouse', entry: 'evlog/clickhouse', factory: 'createClickHouseDrain', env: [['CLICKHOUSE_ENDPOINT', 'http://localhost:8123']], note: '以数据行存储，支持 SQL 查询', to: '/drains/clickhouse', group: 'Your own' },
  { id: 'fs', name: '文件系统', entry: 'evlog/fs', factory: 'createFsDrain', env: [], note: '将 NDJSON 保存到 .evlog/logs，方便你和智能体使用', to: '/drains/fs', group: 'Your own' },
  { id: 'memory', name: '内存', entry: 'evlog/memory', factory: 'createMemoryDrain', env: [], note: '可用于测试断言的环形缓冲区', to: '/drains/memory', group: 'Your own' },
]
