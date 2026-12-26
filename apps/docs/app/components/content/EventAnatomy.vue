<script setup lang="ts">
import { useResizeObserver } from '@vueuse/core'

type PartId = 'events' | 'errors' | 'drains' | 'audit' | 'signals' | 'map' | 'skills' | 'telemetry'

// The checkout request of the quick start, as evlog printed it after its last step.
const { steps: captured } = eventScenarios.checkout!
const lines = prettyLines(captured, captured.length - 1).map(line => ({ ...line, parts: partsOf(line.field) }))

function partsOf(field: string): PartId[] {
  if (field === 'head') return ['events', 'drains', 'signals']
  if (field === 'error') return ['errors', 'drains', 'signals']
  return ['events', 'drains']
}

interface Part {
  id: PartId
  name: string
  to: string
  text: string
}

const parts: Part[] = [
  { id: 'events', name: '事件', to: '/events', text: '这个区块是一条广泛事件。请求处理期间，log.set() 添加了用户和购物车字段。发出响应时，evlog 一次性写入了这些字段。' },
  { id: 'errors', name: '错误', to: '/errors', text: 'createError() 为错误添加 why 和 fix，让原因随错误一起传到控制台、drain 和客户端。' },
  { id: 'drains', name: 'Drains', to: '/drains', text: '同一个事件以 JSON 格式离开进程，发送到 Axiom、OTLP、Sentry 或 evlog.config.ts 中指定的其他后端。' },
  { id: 'audit', name: '审计', to: '/audit', text: '如果这是一次退款，log.audit() 还会记录谁对哪张账单操作，采样时也会保留这条事件。' },
  { id: 'map', name: 'Map', to: '/map', text: 'evlog map 根据每条路由是否会发出这样的事件来评分，并在改动导致分数下降时让 CI 失败。' },
  { id: 'signals', name: 'Signals', to: '/signals', text: '模型读取状态和错误后，将答案写回事件，例如判断这个 402 是否由客户端造成。' },
  { id: 'skills', name: '技能', to: '/skills', text: '这些智能体技能可以将 evlog 接入你的代码，并在智能体调试时读取这样的事件。' },
  { id: 'telemetry', name: '遥测', to: '/telemetry', text: 'CLI 运行或 CI 作业也会生成同类事件，仅在用户同意后发送。' },
]

const content = useDocsContent()
const active = ref<PartId>('events')

const shown = ref(0)

const { root, still } = useFigure({
  steps: lines.map((_, i) => ({ at: 150 + i * 90, run: () => {
    shown.value = i + 1
  } })),
  reset: () => {
    shown.value = 0
  },
  settle: () => {
    shown.value = lines.length
  },
})

const list = useTemplateRef<HTMLElement>('list')
const pill = reactive({ x: 0, y: 0, w: 0, h: 0, travels: false })

function measure() {
  const index = parts.findIndex(p => p.id === active.value)
  const button = list.value?.querySelectorAll<HTMLElement>('[role="tab"]')[index]
  if (!button) return
  pill.x = button.offsetLeft
  pill.y = button.offsetTop
  pill.w = button.offsetWidth
  pill.h = button.offsetHeight
}

watch(active, measure, { flush: 'post' })
useResizeObserver(list, measure)

onMounted(() => {
  measure()
  requestAnimationFrame(() => {
    pill.travels = true
  })
})

function lit(line: { parts: PartId[] }) {
  return line.parts.includes(active.value) || !lines.some(l => l.parts.includes(active.value))
}
</script>

<template>
  <DocsFigure ref="root" :finished="false" still>
    <pre
      class="overflow-x-auto overflow-y-hidden px-5 pt-5 pb-4 font-mono text-[13px]/[1.85] sm:px-6"
      aria-label="evlog 输出的广泛事件"
    ><span
      v-for="(line, i) in lines"
      :key="line.key"
      class="d-step block whitespace-pre transition-[opacity,color] duration-200"
      :data-on="still || shown > i"
      :style="{ opacity: shown > i || still ? (lit(line) ? 1 : 0.28) : undefined }"
    ><span
      v-for="(span, j) in line.spans"
      :key="j"
      :class="[eventToneClass[span.tone], span.bold ? 'font-medium' : '']"
    >{{ span.text }}</span>{{ line.spans.length ? '' : ' ' }}</span></pre>

    <div class="border-t border-(--d-line) px-5 pt-4 pb-5 sm:px-6">
      <div ref="list" role="tablist" aria-label="evlog 的组成部分" class="relative -ml-2 flex flex-wrap gap-1">
        <span
          aria-hidden="true"
          class="absolute top-0 left-0 d-pill"
          :class="pill.travels ? 'transition-[transform,width] duration-[260ms] ease-(--d-ease)' : ''"
          :style="{ transform: `translate(${pill.x}px, ${pill.y}px)`, width: `${pill.w}px`, height: `${pill.h}px` }"
        />
        <button
          v-for="p in parts"
          :key="p.id"
          type="button"
          role="tab"
          :aria-selected="active === p.id"
          class="relative px-2 py-1 text-[13.5px] transition-[color,transform] duration-150 active:scale-[0.97]"
          :class="active === p.id ? 'text-highlighted' : 'text-dimmed hover:text-default'"
          @focus="active = p.id"
          @click="active = p.id"
        >
          {{ p.name }}
        </button>
      </div>

      <div role="tabpanel" class="d-stack mt-3 max-w-[36rem]">
        <p
          v-for="p in parts"
          :key="p.id"
          class="d-xfade text-[14px]/[1.6] text-muted"
          :data-on="active === p.id"
          :aria-hidden="active !== p.id"
        >
          {{ p.text }}
          <NuxtLink
            :to="prefixLink(p.to, content.routeBase)"
            class="ml-1 whitespace-nowrap text-highlighted underline decoration-(--d-line) underline-offset-4 transition-[text-decoration-color] duration-150 hover:decoration-(--d-signal-bright)"
          >
            阅读 {{ p.name }}
          </NuxtLink>
        </p>
      </div>
    </div>
  </DocsFigure>
</template>
