export interface GlossaryTerm {
  term: string
  /** One or two sentences, in the glossary's words. */
  text: string
  /** Where the term shows up in code. */
  code: string
  /** The page that explains it. */
  to: string
}

/** The terms `:term[...]{of="..."}` can point at. The wording follows the Glossary page. */
export const glossary = {
  'wide-event': {
    term: '广泛事件',
    text: '每个工作单元对应一个事件，包含它涉及的所有字段。每个请求、任务或脚本在运行时收集字段，结束时由 evlog 一次写出。',
    code: 'log.set()',
    to: '/events',
  },
  'drain': {
    term: 'drain',
    text: '事件离开进程后的去向。在 evlog.config.ts 中指定 drain 后，每条路由、每个任务和脚本都会将事件发送到该目标。',
    code: 'createAxiomDrain()',
    to: '/drains',
  },
  'enricher': {
    term: '增强器',
    text: '在事件发出前添加字段，例如用户代理或区域。它不参与请求处理链。',
    code: 'evlog:enrich',
    to: '/events/enrichers',
  },
  'pipeline': {
    term: '流水线',
    text: '为 drain 提供批处理、重试和缓冲功能，让一次 HTTP 调用携带多个事件，并在发送失败时重试。',
    code: 'createDrainPipeline()',
    to: '/drains',
  },
  'error-catalog': {
    term: '错误目录',
    text: '可在多个位置抛出的错误。只需统一定义一次名称、状态、原因和解决方法，所有使用位置都能获得类型支持。',
    code: 'defineErrorCatalog()',
    to: '/errors/catalogs',
  },
} satisfies Record<string, GlossaryTerm>

export type GlossaryKey = keyof typeof glossary
