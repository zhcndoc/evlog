<script setup lang="ts">
import { cliVersion, version } from 'evlog/package.json'
import { examples } from '~/utils/landing/examples'

const groups = {
  Product: [examples.core, examples.ai, examples.audit].map(({ name, to }) => ({ label: name, to })),
  Docs: [
    { label: '介绍', to: '/start/introduction' },
    { label: '快速开始', to: '/start/quick-start' },
    { label: '集成', to: '/integrate/overview' },
    { label: 'Node.js 日志', to: '/use-cases/structured-logging-nodejs' },
    { label: '前端日志', to: '/use-cases/client-logging' },
  ],
  Compare: [
    { label: 'Pino', to: '/compare/pino' },
    { label: 'Winston', to: '/compare/winston' },
    { label: 'OpenTelemetry', to: '/compare/opentelemetry' },
    { label: 'LogTape', to: '/compare/logtape' },
    { label: 'consola', to: '/compare/consola' },
  ],
  Source: [
    { label: 'GitHub', to: 'https://github.com/evloghq/evlog' },
    { label: '问题', to: 'https://github.com/evloghq/evlog/issues' },
    { label: '更新日志', to: 'https://github.com/evloghq/evlog/releases' },
  ],
  Agents: [
    { label: '智能体技能', to: '/reference/agent-skills' },
    { label: '文档 MCP', to: '/reference/mcp' },
    { label: 'llms.txt', to: '/llms.txt' },
  ],
}
</script>

<template>
  <section id="start" class="sec wrap" data-section="landing-close">
    <footer class="g12">
      <div class="setup">
        <h2>上次排查问题时，你希望日志里还记了什么？</h2>
        <p class="lede story">
          让智能体帮你配置 evlog。重新发送失败的请求，再问问它从日志中发现了什么。
        </p>
        <p class="lede technical">
          运行 <code>evlog init</code>，用 <code>log.set()</code> 补上缺失的字段，再发送一次请求。在终端中查看事件。
        </p>
        <LandingActions>
          快速开始
        </LandingActions>
      </div>
      <nav aria-label="evlog 相关链接">
        <div v-for="(links, group) in groups" :key="group">
          <p>{{ { Product: '产品', Docs: '文档', Compare: '对比', Source: '源码', Agents: '智能体' }[group] }}</p>
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            class="ln"
            :to="link.to"
            :external="link.to === '/llms.txt'"
            prefetch-on="interaction"
          >
            {{ link.label }}
          </NuxtLink>
        </div>
      </nav>
      <div class="colophon">
        <p>作者 <a class="ln" href="https://hugorcd.com/">HugoRCD</a> 和 <a class="ln" href="https://github.com/evloghq/evlog/graphs/contributors">贡献者</a></p>
        <a class="ln" href="https://github.com/evloghq/evlog/blob/main/LICENSE">MIT 许可证</a>
        <div class="packages">
          <a href="https://www.npmjs.com/package/evlog">evlog <span>v{{ version }}</span></a>
          <a href="https://www.npmjs.com/package/@evlog/cli">@evlog/cli <span>v{{ cliVersion }}</span></a>
        </div>
        <a class="return" href="#">
          返回顶部
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14V2m-5 5 5-5 5 5" /></svg>
        </a>
      </div>
    </footer>
  </section>
</template>

<style>
.lp #start {
  padding-block: var(--sp80) var(--sp24);
  footer { align-items: baseline; font: var(--t-ui); }
  .setup { grid-column: 1 / span 5; display: grid; grid-template-columns: minmax(0, 1fr); }
  h2 { font: 400 32px/36px var(--sans); letter-spacing: -.045em; }
  .lede { grid-area: 2 / 1; margin-top: var(--sp12); max-width: 420px; font: 400 15px/24px var(--sans); text-wrap: balance; }
  .actions { margin-top: var(--sp40); flex-wrap: wrap; }
  .prompt .tip { top: auto; bottom: calc(100% + 6px); z-index: 1; }
  @media (max-width: 440px) {
    .actions { width: 100%; grid-template-columns: 1fr; row-gap: var(--sp8); }
    .prompt .tip { right: auto; bottom: calc(200% + var(--sp8) + 6px); }
  }
  nav { grid-column: 6 / -1; display: grid; grid-template-columns: repeat(5, auto); justify-content: space-between; gap: var(--gut); }
  nav div { display: grid; align-content: start; justify-items: start; }
  nav p { font-weight: 500; margin-bottom: 12px; }
  nav a { line-height: 36px; }
  nav a::after { bottom: 5px; }
  .packages { display: flex; gap: var(--sp24); margin-left: auto; font: var(--t-code); }
  .packages a { line-height: 40px; }
  .packages span { color: var(--fg-2); }
  .packages a:hover { color: var(--fg); }
  .colophon {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: var(--sp24);
    margin-top: var(--sp64);
    padding-top: var(--sp24);
    border-top: var(--hair) solid var(--rule-2);
    color: var(--fg-3);
    font-size: 13px;
  }
  .return { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; color: var(--fg-2); }
  .return svg { width: 15px; fill: none; stroke: currentColor; transition: transform .2s var(--ease); }
  .return:hover { color: var(--fg); }
  .return:hover svg { transform: translateY(-2px); }
  @media (max-width: 1024px) {
    padding-top: var(--sp48);
    .setup, nav { grid-column: 1 / -1; }
    .lede { max-width: 460px; }
    nav { margin-top: var(--sp48); grid-template-columns: repeat(5, 1fr); }
    .colophon { margin-top: var(--sp40); }
  }
  @media (max-width: 820px) {
    nav { grid-template-columns: repeat(3, 1fr); }
    .colophon { display: grid; grid-template-columns: 1fr auto; gap: 4px var(--sp12); justify-items: start; padding-top: var(--sp16); }
    .packages { margin: 0; gap: var(--sp16); }
    .return, .colophon > .ln { justify-self: end; }
  }
  @media (max-width: 540px) {
    h2 { font-size: clamp(26px, 8vw, 32px); }
    nav { grid-template-columns: 1fr 1fr; margin-top: var(--sp24); row-gap: var(--sp16); }
    nav a { line-height: 36px; }
    nav p { margin-bottom: 6px; }
    .colophon { margin-top: var(--sp24); }
    .packages { grid-area: 1 / 1 / 2 / -1; width: 100%; justify-content: space-between; }
    .colophon p { grid-column: 1 / -1; }
    .colophon > .ln { justify-self: start; }
  }
}
</style>
