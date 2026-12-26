<script setup lang="ts">
import { frameworks } from '~/utils/frameworks'

const props = defineProps<{ framework: string }>()

const { choose } = useFrameworkChoice('hint')
const label = computed(() => frameworks.find(f => f.id === props.framework)?.label)
</script>

<!-- On a framework's own page: offer it as the site-wide choice. Which line shows is decided by the
     before-paint `data-fw-*` CSS, and nothing shows once this framework is the choice. -->
<template>
  <div class="text-[13.5px]">
    <p data-fw-none class="mb-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span class="text-dimmed">将本文档中的所有示例切换为 {{ label }}</span>
      <button type="button" class="shrink-0 text-highlighted underline decoration-(--d-line) decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-150 hover:decoration-(--d-signal-bright)" @click="choose(framework)">
        使用 {{ label }}
      </button>
    </p>
    <p :data-fw-other="framework" class="mb-8 flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span class="text-dimmed">
        文档其他页面显示的是
        <template v-for="f in frameworks" :key="f.id">
          <span :data-fw-only="f.id" class="text-muted">{{ f.label }}</span>
        </template>
        示例
      </span>
      <button type="button" class="shrink-0 text-highlighted underline decoration-(--d-line) decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-150 hover:decoration-(--d-signal-bright)" @click="choose(framework)">
        切换到 {{ label }}
      </button>
    </p>
  </div>
</template>
