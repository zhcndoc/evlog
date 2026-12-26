<script setup lang="ts">
import { revealInView } from '~/utils/landing/dom'

const root = useTemplateRef<HTMLElement>('root')
let stop = () => {}

onMounted(() => {
  stop = revealInView(root.value!, root.value!.querySelector('.st')!, 0.5)
})
onBeforeUnmount(() => stop())
</script>

<template>
  <section id="ai" ref="root" class="sec" data-section="landing-ai">
    <div class="wrap">
      <header class="sh g12">
        <LandingTopic topic="ai" />
        <h2>助手真的创建工单了吗？</h2>
        <p class="lede story">
          200 表示聊天服务发出了回复。工具真的执行成功了吗？evlog 的 AI SDK 集成会记录每次工具调用及其耗时。打开回复捕获，就能对照助手的承诺与实际结果。
        </p>
        <p class="lede technical">
          <code>evlog/ai</code> 的 <code>createEvlogIntegration()</code> 会在请求事件中记录工具调用。在 <code>createAILogger()</code> 中设置 <code>output: true</code>，即可将回复与失败的 <code>openTicket</code> 调用进行对比。
        </p>
      </header>

      <div class="fig af">
        <div class="chat r-panel lifted">
          <div class="ch">
            <b>客服</b>
          </div>
          <div class="ms">
            <p class="me">
              物流信息已经三天没更新了。能帮我查查订单 ord_8812 吗？
            </p>
            <div class="bt">
              <p class="who">
                助手 · 14:02
              </p><p>你的包裹在配送站。 <span class="claim">我已经创建了工单。</span></p>
            </div>
          </div>
          <p class="cp">
            输入消息
          </p>
        </div>

        <figure class="card pop" aria-label="订单 ord_8812 的工具调用">
          <figcaption class="r-cardh">
            <span><span class="d">POST</span> <span class="p">/api/assistant</span></span><span class="ok">200</span><span class="d">耗时 864 毫秒</span><span class="m">14:02:12.517</span>
          </figcaption>
          <p class="result-line">
            ord_8812 <strong>未创建工单</strong>
          </p>
          <ol class="st">
            <li class="r s">
              <span class="l">第 1 步</span><span class="f">tool-calls</span>
            </li>
            <li class="r t" style="--w: 21.06%; --d: .1s">
              <span class="l">trackOrder</span><span class="bar"><i /></span><span class="du">182ms</span><svg width="12" height="12" viewBox="0 0 12 12" role="img" aria-label="成功"><path class="y" d="M2.5 6.5l2.5 2.5 4.5-5.5" /></svg>
            </li>
            <li class="r s">
              <span class="l">第 2 步</span><span class="f">tool-calls</span>
            </li>
            <li class="r t on" data-focal style="--w: 5.44%; --d: .4s">
              <span class="rl" /><span class="l">openTicket</span><span class="bar"><i /></span><span class="du">47ms</span><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path class="n" d="M3 3l6 6M9 3l-6 6" /></svg><span class="er">403 · 无权创建工单</span>
            </li>
            <li class="r s">
              <span class="l">第 3 步</span><span class="f">stop</span>
            </li>
          </ol>
          <dl class="fs">
            <div><dt>模型</dt><dd>claude-fable-5.2</dd></div>
            <div><dt>输入 token 数</dt><dd>1,204</dd></div>
            <div><dt>输出 token 数</dt><dd>34</dd></div>
            <div class="c">
              <dt>预估费用 · 3 次调用</dt><dd>$0.010992</dd>
            </div>
          </dl>
        </figure>

        <figure class="code r-panel lifted">
          <figcaption class="r-cardh">
            server/api/assistant.post.ts
          </figcaption>
          <pre><span class="cl">log.<span class="fn">set</span>({ order: { id: order.id } })</span><span class="cl"><span class="kw">const</span> ai <span class="pn">=</span> <span class="fn" data-focal>createAILogger</span><span class="pn">(</span>log<span class="pn">, {</span></span><span class="cl">  output: <span class="kw">true</span>,</span><span class="cl">  cost<span class="pn">: {</span> <span class="str">'claude-fable-5.2'</span><span class="pn">: {</span> input<span class="pn">:</span> <span class="num">8</span><span class="pn">,</span> output<span class="pn">:</span> <span class="num">40</span> <span class="pn">} },</span></span><span class="cl"><span class="pn">})</span></span><span class="cl"><span class="kw">const</span> agent <span class="pn">=</span> <span class="kw">new</span> <span class="fn">ToolLoopAgent</span><span class="pn">({</span></span><span class="cl">  model<span class="pn">:</span> ai<span class="pn">.</span><span class="fn" data-focal>wrap</span><span class="pn">(</span><span class="str">'anthropic/claude-fable-5.2'</span><span class="pn">),</span></span><span class="cl">  tools<span class="pn">: {</span> trackOrder<span class="pn">,</span> openTicket <span class="pn">},</span></span><span class="cl">  telemetry<span class="pn">: {</span> integrations<span class="pn">: [</span><span class="fn" data-focal>createEvlogIntegration</span><span class="pn">(</span>ai<span class="pn">)] },</span></span><span class="cl"><span class="pn">})</span></span></pre>
        </figure>
      </div>
    </div>
  </section>
</template>

<style>
/* The shop's support chat as the customer saw it, with the request's wide event laid over its right column: the reply
   promises a ticket, the event says openTicket failed. The code that wrote the event sits under the chat.
   Tracks: the chat's message column (five columns), a gutter, the sixth column the card overlaps, then the rest; each
   one a whole pixel, so the card's edges land on the device grid. The card ends with the code and starts at least 64 px
   under the chat's top; when it is the taller side, the chat grows above its messages, as a chat does. */
.lp #ai {
  .af { --pi: var(--sp20); display: grid; row-gap: var(--sp24);
    grid-template-columns: round(5 * (100% - 11 * var(--gut)) / 12 + 4 * var(--gut), 1px) var(--gut) round((100% - 11 * var(--gut)) / 12, 1px) minmax(0, 1fr);
    grid-template-rows: 1fr auto; }

  /* ── the chat: its messages keep to the first track, so the card covers none of them ── */
  .chat { grid-column: 1 / 4; grid-row: 1; display: grid; grid-template-columns: subgrid; grid-template-rows: 48px 1fr auto auto; font: var(--t-ui); color: var(--fg-2); }
  .ch { grid-column: 1 / -1; display: flex; align-items: center; padding: 0 var(--sp24); box-shadow: inset 0 calc(-1 * var(--hair)) var(--rule-2); }
  .ch b { font-weight: 500; color: var(--fg); }
  .ms { grid-column: 1; grid-row: 3; display: flex; flex-direction: column; gap: var(--sp16); padding: var(--sp24) 0 var(--sp24) var(--sp24); }
  /* the bubble hugs its text, rounded up to a whole pixel so its fill lands on the device grid */
  .me { align-self: flex-end; width: calc-size(fit-content, round(up, size, 1px)); max-width: round(down, 80%, 1px); padding: var(--sp12) var(--sp16); background: var(--wash); color: var(--fg); }
  .who { font: 400 12px/20px var(--sans); color: var(--fg-3); margin-bottom: var(--sp4); }
  .cp { grid-column: 1; grid-row: 4; display: flex; align-items: center; height: 40px; margin: 0 0 var(--sp24) var(--sp24); padding: 0 var(--sp12); box-shadow: inset 0 0 0 var(--hair) var(--edge); color: var(--fg-3); }

  /* ── the request's wide event: over the chat's sixth column, down to the foot of the code ── */
  .card { grid-column: 3 / 5; grid-row: 1 / 3; align-self: end; z-index: 1; margin-top: var(--sp64); font: var(--t-code); color: var(--fg-2); --fg-3: var(--fg-3-lift); }
  .r-cardh .p { color: var(--fg); }
  .r-cardh .ok { color: var(--diff-add-fg); }
  .r-cardh .d { color: var(--fg-3); }
  .result-line { display: flex; justify-content: space-between; padding: var(--sp20) var(--pi) 0; }
  .result-line strong { white-space: nowrap; margin-left: var(--sp12); }
  .st { list-style: none; padding: var(--sp8) 0; }
  .r { --lx: 36px; position: relative; display: grid; grid-template-columns: 24px 104px minmax(0, 1fr) 48px 12px; column-gap: var(--sp12); grid-template-rows: 36px; align-items: center; padding: 0 var(--pi); }
  .r.s .l { grid-column: 1 / span 2; color: var(--fg-2); }
  .r.s .f { grid-column: 4 / span 2; justify-self: end; color: var(--fg-3); white-space: nowrap; }
  .r.t .l { grid-column: 2; color: var(--fg); }
  .r.t .du { grid-column: 4; justify-self: end; color: var(--fg-2); }
  .r.t svg { grid-column: 5; display: block; fill: none; stroke-linecap: round; }
  .r.t .y { stroke: var(--diff-add-fg); }
  .r.t .n { stroke: var(--diff-del-fg); }
  /* the elbow: from under the step's label down to the middle of the tool's first line, then across */
  .r.t::before, .r.t::after { content: ""; position: absolute; background: var(--line); }
  .r.t::before { left: calc(var(--pi) + 4px); top: -8px; width: 1px; height: 26px; }
  .r.t::after { left: calc(var(--pi) + 5px); top: 17px; width: calc(var(--lx) - 13px); height: 1px; }
  /* the track is the whole request, the fill this tool's duration_ms, both on whole pixels */
  .bar { grid-column: 3; position: relative; height: 4px; background: var(--rule-2); }
  .bar i { position: absolute; left: 0; top: 0; bottom: 0; width: max(2px, round(var(--w), 1px)); background: var(--fg-3); transform-origin: left; }
  .r.t.on { background: var(--band); padding-bottom: var(--sp8); }
  .r.t.on .bar i { background: var(--bar-blue); }
  .r.t.on .du { color: var(--fg); }
  .r.t.on .rl { position: absolute; left: 0; top: 0; bottom: 0; width: 2px; background: var(--accent); }
  .r.t .er { grid-column: 2 / -1; color: var(--diff-del-fg); line-height: 20px; }
  .fs { display: grid; row-gap: var(--sp8); padding: var(--sp20) var(--pi) var(--sp24); box-shadow: inset 0 var(--hair) var(--rule-2); }
  .fs > div { display: flex; align-items: baseline; justify-content: space-between; gap: var(--sp8); }
  .fs dt { font: var(--t-ui); }
  .fs dd { color: var(--fg); }
  .fs .c { margin-top: var(--sp4); padding-top: var(--sp12); border-top: var(--hair) solid var(--edge); }
  .fs .c dd { color: var(--ink-blue); font: var(--t-head); letter-spacing: var(--tr-head); }

  /* ── the code that wrote the event, under the chat ── */
  .code { grid-column: 1; grid-row: 2; }
  .code pre { padding: var(--sp16); font: var(--t-code); color: var(--fg-2); white-space: pre; }
  /* syntax: keywords, strings and numbers carry the colour; punctuation is fg-3, since --syn-punc measures under 6:1 here */
  .code .kw { color: var(--syn-kw); }
  .code .fn { color: var(--syn-fn); }
  .code .str { color: var(--syn-str); }
  .code .num { color: var(--syn-num); }
  .code .pn { color: var(--fg-3); }
  .code .cl { display: block; }

  /* ── once on enter: each tool's bar grows to its duration, then the failed one is marked ── */
  .mo & .bar i { transition: transform .9s var(--ease) var(--d, 0s); }
  .claim { color: var(--fg); background: linear-gradient(var(--diff-del-fg) 0 0) left bottom / 100% 1px no-repeat; padding-bottom: 2px; }
  .mo &:not(.in) .claim { background-size: 0 1px; }
  .mo &.in .claim { transition: background-size .55s var(--ease) 1s; }
  .mo & .r.t.on { transition: background-color .5s var(--ease) 1s; }
  .mo & .r.t.on .rl { transition: opacity .5s var(--ease) 1s; }
  .mo &:not(.in) .bar i { transform: scaleX(0); }
  .mo &:not(.in) .r.t.on { background-color: transparent; }
  .mo &:not(.in) .r.t.on .rl { opacity: 0; }

  @media (max-width: 1263px) {
    .code pre { white-space: pre-wrap; }
    .code .cl { padding-left: 4ch; text-indent: -4ch; overflow-wrap: anywhere; }
  }
  /* phone: the chat, then the event, then the code */
  @media (max-width: 860px) {
    .af { --pi: var(--sp16); grid-template-columns: minmax(0, 1fr); grid-template-rows: auto auto auto; row-gap: var(--sp16); }
    .chat { grid-column: 1; grid-template-columns: minmax(0, 1fr); }
    .ch { padding-left: var(--sp16); }
    .ms { padding: var(--sp16); }
    .cp { margin: 0 var(--sp16) var(--sp16); }
    .card { grid-column: 1; grid-row: 2; margin-top: 0; }
    .card .r-cardh .m { display: none; }
    .code { grid-row: 3; }
    .r { --lx: 24px; grid-template-columns: 16px 88px minmax(0, 1fr) 40px 12px; column-gap: var(--sp8); }
  }
}
.lp [data-view=story] #ai {
  .code, .cp, .fs, .r.s { display: none; }
  .af { grid-template-rows: auto; }
  .card { align-self: start; margin-top: 0; }
  .result-line { flex-wrap: wrap; gap: var(--sp8); }
  .result-line strong { margin: 0; }
  .r.t::before, .r.t::after { display: none; }
  .r.t.on { background-color: var(--diff-del-bg); }
  .r.t.on .bar i, .r.t.on .rl { background: var(--diff-del-fg); }
  .mo &:not(.in) .r.t.on { background-color: transparent; }
}
</style>
