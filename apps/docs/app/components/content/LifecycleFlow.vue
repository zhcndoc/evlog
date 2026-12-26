<script setup lang="ts">
import { useFigureSteps } from '../../composables/useFigure'
import { redactionFields } from '../../utils/redaction'
import DocsFigure from '../docs/DocsFigure.vue'
import DocsFigureSteps from '../docs/DocsFigureSteps.vue'

type PhaseKind = 'travel' | 'transform' | 'sample' | 'drain'

interface LifecycleStage {
  name: string
  outcome: string
  state: string
  ms: number
  phase: PhaseKind
}

const late = ref(false)
const drop = ref(false)
const failed = ref(false)

const stages = computed<LifecycleStage[]>(() => [
  { name: '路由过滤', outcome: '/api/**', state: '已匹配路由', ms: 0, phase: 'travel' },
  { name: '创建日志记录器', outcome: 'requestId', state: '已开始计时', ms: 1, phase: 'travel' },
  { name: '累积上下文', outcome: 'log.set() ×3', state: '正在收集字段', ms: 48, phase: 'transform' },
  { name: '请求结束', outcome: failed.value ? '402，耗时 234 毫秒' : '200，耗时 234 毫秒', state: failed.value ? '抛出错误' : '已发送响应', ms: 234, phase: 'travel' },
  { name: '丢弃和最低级别', outcome: 'passed', state: '级别符合要求', ms: 235, phase: 'sample' },
  { name: '尾部采样', outcome: failed.value ? 'status ≥ 400' : '无保留规则', state: failed.value ? '按规则保留' : '检查采样率', ms: 235, phase: 'sample' },
  { name: '头部采样', outcome: failed.value ? 'skipped' : drop.value ? 'info: 0%' : 'info: 100%', state: !failed.value && drop.value ? '已丢弃' : '已保留', ms: 236, phase: 'sample' },
  { name: '构建事件', outcome: failed.value ? 'error, duration' : 'level, duration', state: '已封装', ms: 236, phase: 'transform' },
  { name: '脱敏', outcome: late.value ? '暂无邮箱' : 'user.email', state: late.value ? '未匹配' : '邮箱已掩盖', ms: 237, phase: 'transform' },
  { name: '增强', outcome: late.value ? 'geo, user.email' : 'geo', state: late.value ? '已添加原始邮箱' : '已添加国家', ms: 238, phase: 'transform' },
  { name: '控制台', outcome: 'JSON', state: '已输出', ms: 239, phase: 'drain' },
  { name: 'Drain', outcome: 'Axiom', state: '已发送至 Axiom', ms: 312, phase: 'drain' },
])

const PHASE_META: Record<PhaseKind, { label: string, color: string }> = {
  travel: { label: '处理中', color: 'var(--ui-text-muted)' },
  transform: { label: '转换', color: 'var(--d-signal-text)' },
  sample: { label: '采样', color: 'var(--d-warn)' },
  drain: { label: 'Drain', color: 'var(--d-out-ok)' },
}

const STAGE = { create: 1, accumulate: 2, end: 3, tail: 5, head: 6, build: 7, redact: 8, enrich: 9, drain: 11 }
const last = computed(() => (!failed.value && drop.value) ? STAGE.head : STAGE.drain)

const email = redactionFields.find(field => field.key === 'user.email')!
const sets = [
  { key: 'user', value: 'id=42' },
  { key: 'cart', value: 'items=3 total=9999' },
  { key: 'payment', value: 'method=card status=ok' },
]

const { root, finished, still, playing, paused, duration, replay, togglePlay, current, inspect, stepBy } = useFigureSteps(stages.value.length)
const dropped = computed(() => !failed.value && drop.value && current.value === STAGE.head)
const masked = computed(() => !late.value && current.value >= STAGE.redact)
const exposed = computed(() => late.value && current.value >= STAGE.enrich)
const activeStage = computed(() => stages.value[current.value]!)
const phaseInfo = computed(() => PHASE_META[activeStage.value.phase])

watch([late, drop, failed], () => inspect(last.value))
watch(current, (stage) => {
  if (!failed.value && drop.value && stage >= STAGE.head) inspect(STAGE.head)
})
</script>

<template>
  <DocsFigure
    ref="root"
    data-section="lifecycle-flow"
    class="@container"
    caption="拖动时间轴或选择阶段来查看请求。切换到 402 错误，即使 info 采样率为 0%，也能看到尾部采样保留该事件。"
    :finished
    :still
    :playing
    :paused
    :step="current"
    :total-steps="last + 1"
    :progress="playing ? undefined : current / STAGE.drain"
    :duration="duration * last / STAGE.drain"
    @replay="replay"
    @toggle="togglePlay"
    @prev="stepBy(-1, last)"
    @next="stepBy(1, last)"
  >
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-(--d-line) px-2.5 py-2 text-xs text-muted">
      <div class="flex items-center font-mono" role="group" aria-label="在哪个阶段添加 user.email">
        <span class="mr-2 pl-1.5 font-sans @max-[32rem]:hidden">邮箱</span>
        <button
          v-for="(source, i) in ['log.set()', 'enrich()']"
          :key="source"
          type="button"
          class="d-tab h-7 px-2 hover:text-highlighted aria-pressed:text-highlighted motion-safe:transition-colors"
          :aria-pressed="late === Boolean(i)"
          @click="late = Boolean(i)"
        >
          {{ source }}
        </button>
      </div>

      <div class="flex items-center gap-1.5">
        <div class="flex items-center font-mono" role="group" aria-label="请求结果">
          <button
            type="button"
            class="d-tab h-7 px-2 hover:text-highlighted aria-pressed:text-highlighted motion-safe:transition-colors"
            :aria-pressed="!failed"
            @click="failed = false"
          >
            200
          </button>
          <button
            type="button"
            class="d-tab h-7 px-2 hover:text-highlighted aria-pressed:text-(--d-out-error) motion-safe:transition-colors"
            :aria-pressed="failed"
            @click="failed = true"
          >
            402
          </button>
        </div>

        <button
          type="button"
          class="flex h-7 items-center gap-2 px-2 font-mono whitespace-nowrap hover:bg-(--d-raised-strong) hover:text-highlighted motion-safe:transition-colors"
          role="switch"
          :aria-checked="!drop"
          aria-label="保留 info 事件"
          @click="drop = !drop"
        >
          info: {{ drop ? '0%' : '100%' }}
          <span class="w-6 rounded-full p-0.5 motion-safe:transition-colors" :class="drop ? 'bg-(--d-rail)' : 'bg-(--d-signal)'">
            <span class="block size-2.5 rounded-full bg-white motion-safe:transition-transform" :class="{ 'translate-x-full': !drop }" />
          </span>
        </button>
      </div>
    </div>

    <!-- Scrubbable request timeline bar: always available so readers can drag directly across all 12 stages. -->
    <div class="overflow-x-clip border-b border-(--d-line) bg-(--ui-bg)/45 px-4 pt-2.5 pb-2">
      <div class="flex items-center gap-2 text-[11.5px] text-muted">
        <span class="inline-flex min-w-0 items-center gap-1.5 font-medium text-highlighted">
          <span class="size-1.5 shrink-0 rounded-full" :style="{ background: phaseInfo.color }" aria-hidden="true" />
          <span class="truncate">{{ activeStage.name }}</span>
        </span>
        <span class="text-dimmed">·</span>
        <span class="shrink-0 text-dimmed">{{ phaseInfo.label }}</span>
        <span class="ml-auto shrink-0 font-mono text-[11px] text-dimmed tabular-nums">+{{ activeStage.ms }}ms</span>
      </div>
      <div class="scrubber relative mt-1 flex h-7 items-center justify-between px-1">
        <span class="absolute inset-x-1 h-px bg-(--d-line)" aria-hidden="true" />
        <span
          class="scrubber-fill absolute left-1 h-[1.5px] origin-left bg-(--d-signal-text)"
          :style="{ width: `calc((100% - 0.5rem) * ${current / STAGE.drain})` }"
          aria-hidden="true"
        />
        <button
          v-for="(stage, i) in stages"
          :key="stage.name"
          type="button"
          :disabled="i > last"
          class="relative z-[1] grid size-5 place-items-center disabled:cursor-default disabled:opacity-25"
          :aria-label="`第 ${i + 1} 阶段：${stage.name}`"
          @click="inspect(i)"
        >
          <span
            class="block rounded-full motion-safe:transition-[transform,background-color] motion-safe:duration-150"
            :class="i === current ? 'size-2 bg-(--ui-text-highlighted)' : i < current ? 'size-1.5 bg-(--d-signal-text)' : 'size-1.5 bg-(--d-rail)'"
          />
        </button>
        <input
          type="range"
          min="0"
          :max="last"
          :value="current"
          aria-label="拖动查看请求生命周期的各个阶段"
          :aria-valuetext="`第 ${current + 1} 阶段，共 ${stages.length} 个：${activeStage.name}`"
          class="absolute inset-y-0 left-0 z-[2] cursor-ew-resize opacity-0"
          :style="{ width: `${100 * last / STAGE.drain}%` }"
          @input="inspect(($event.target as HTMLInputElement).valueAsNumber)"
        >
      </div>
    </div>

    <div class="grid @min-[34rem]:grid-cols-[43%_1fr]">
      <div class="border-r border-(--d-line) px-4 py-3 @max-[34rem]:hidden">
        <DocsFigureSteps
          v-slot="{ item }"
          :items="stages"
          :current
          :last
          aria-label="请求阶段"
          @select="inspect"
        >
          <span class="shrink-0 text-[13px]">{{ item.name }}</span>
          <span class="ml-auto truncate font-mono text-[11.5px] text-dimmed">{{ item.outcome }}</span>
        </DocsFigureSteps>
      </div>

      <div class="flex flex-col p-4" :aria-live="playing ? 'off' : 'polite'">
        <p class="mb-2 flex items-center gap-2 text-[13px] text-muted">
          {{ current < STAGE.build ? '上下文' : '事件' }}
          <span class="font-mono text-xs tabular-nums @max-[34rem]:hidden">{{ current + 1 }}/{{ stages.length }}</span>
          <span
            class="ml-auto font-mono text-[11.5px]"
            :class="{
              'text-(--d-out-error)': dropped || exposed || (failed && current === STAGE.end),
              'text-(--d-out-ok)': masked && !dropped,
            }"
          >{{ activeStage.state }}</span>
        </p>

        <div class="font-mono text-[12px]/6 motion-safe:transition-opacity" :class="{ 'opacity-45': dropped }">
          <p class="flex flex-wrap gap-x-2 text-highlighted">
            <span class="d-step" :class="failed ? 'text-(--d-out-error)' : 'text-(--d-out-key)'" :data-on="current >= STAGE.build">{{ failed ? 'ERROR' : 'INFO' }}</span>
            <span>POST /api/checkout</span>
            <span class="d-step text-dimmed" :data-on="current >= STAGE.end">
              <span :class="failed ? 'text-(--d-out-error)' : 'text-(--d-out-ok)'">{{ failed ? '402' : '200' }}</span> 耗时 234 毫秒
            </span>
          </p>
          <ul class="d-rail">
            <li class="d-step" :data-on="current >= STAGE.create" :data-lit="current === STAGE.create || undefined">
              <span class="block">
                <span class="text-(--d-out-key)">requestId:</span>
                <span class="ml-[1ch] text-default">4a8ff3a8</span>
              </span>
            </li>
            <li
              v-for="field in sets"
              :key="field.key"
              class="d-step"
              :data-on="current >= STAGE.accumulate"
              :data-lit="current === STAGE.accumulate || (current === (late ? STAGE.enrich : STAGE.redact) && field.key === 'user') || undefined"
            >
              <span class="flex flex-wrap gap-x-[1ch] text-default">
                <span class="text-(--d-out-key)">{{ field.key }}:</span>
                <span>{{ field.key === 'payment' && failed ? 'method=card status=declined' : field.value }}</span>
                <span v-if="field.key === 'user'" class="d-stack">
                  <span class="d-xfade" :data-on="exposed || (!late && !masked)" :class="{ 'text-(--d-out-error)': exposed }">email={{ email.raw }}</span>
                  <span class="d-xfade" :data-on="masked">email=<span class="text-(--d-out-ok)">{{ email.masked }}</span></span>
                </span>
              </span>
            </li>
            <li class="d-step" :data-on="failed && current >= STAGE.end" :data-lit="(failed && current === STAGE.end) || undefined">
              <span class="block">
                <span class="text-(--d-out-key)">error:</span>
                <span class="ml-[1ch] text-(--d-out-error)">付款失败</span>
              </span>
            </li>
            <li class="d-step" :data-on="current >= STAGE.enrich" :data-lit="current === STAGE.enrich || undefined">
              <span class="block">
                <span class="text-(--d-out-key)">geo:</span>
                <span class="ml-[1ch] text-default">country=FR</span>
              </span>
            </li>
          </ul>
        </div>
        <div class="mt-auto pt-4">
          <div class="d-stack border-t border-(--d-line) pt-3 text-[13px]/5 text-pretty text-muted">
            <p class="d-xfade" :data-on="failed && !late">
              <span class="block font-medium text-default">第 6 阶段保留，第 9 阶段脱敏</span>
              状态码 402 命中尾部采样规则，即使 info 采样率为 0% 也会跳过头部采样。邮箱会在发送到 Axiom 前脱敏。
            </p>
            <p class="d-xfade" :data-on="failed && late">
              <span class="block font-medium text-(--d-out-error)">第 6 阶段保留，第 10 阶段仍未脱敏</span>
              402 跳过了头部采样，但增强器是在脱敏完成后才追加邮箱的。
            </p>
            <p class="d-xfade" :data-on="!failed && !drop && !late">
              <span class="block font-medium text-default">第 9 阶段已脱敏</span>
              处理程序在脱敏之前添加了邮箱。控制台和 Axiom 收到的都是掩盖后的地址。
            </p>
            <p class="d-xfade" :data-on="!failed && !drop && late">
              <span class="block font-medium text-(--d-out-error)">第 10 阶段未脱敏</span>
              增强器在脱敏之后才添加邮箱。请在增强器中掩盖邮箱，或改用 log.set() 添加它。
            </p>
            <p class="d-xfade" :data-on="!failed && drop">
              <span class="block font-medium text-default">第 7 阶段已丢弃</span>
              没有匹配到保留规则。采样率为 0% 时，evlog 在构建事件之前就会停止。控制台和 Axiom 都收不到该事件。
            </p>
          </div>
        </div>
      </div>
    </div>
  </DocsFigure>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .scrubber-fill {
    transition: width 220ms var(--d-ease);
  }
}

.scrubber:has(input:focus-visible) {
  outline: 1.5px solid var(--d-signal-text);
  outline-offset: 2px;
}
</style>
