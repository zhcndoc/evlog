<script setup lang="ts">
import { afterFonts, observeFigure, revealInView, spaces, wholeWidth } from '~/utils/landing/dom'

const root = useTemplateRef<HTMLElement>('root')
const stops: (() => void)[] = []

onMounted(() => {
  const el = root.value!
  // the card hangs out of the window by however tall it is at this width; the figure reserves exactly that, so the
  // section still ends --section under the card
  const fig = el.querySelector<HTMLElement>('.fig')!, pr = el.querySelector<HTMLElement>('.pr')!, card = el.querySelector<HTMLElement>('.card')!
  const reserve = () => {
    const hang = card.offsetHeight ? card.getBoundingClientRect().bottom - pr.getBoundingClientRect().bottom : 0
    fig.style.paddingBottom = `${Math.max(0, Math.ceil(hang))}px`
  }
  reserve()
  // the merge button's ring is an inset shadow: a whole-pixel width keeps its right edge on the device grid
  const whole = () => wholeWidth(el.querySelectorAll<HTMLElement>('.mbtn'))
  whole()
  stops.push(afterFonts(() => {
    whole()
    reserve()
  }))
  stops.push(observeFigure(pr, reserve))
  stops.push(revealInView(el, fig, 0.3, false))
})
onBeforeUnmount(() => {
  for (const stop of stops) stop()
})
</script>

<template>
  <section id="pr" ref="root" class="sec wrap" data-section="landing-pr">
    <div class="g12 sh">
      <LandingTopic topic="pr" />
      <h2>在合并前发现遗漏的日志</h2>
      <p class="lede story">
        同事增加了批量修改角色的功能。在拉取请求中运行 <code>evlog map</code> 就能发现遗漏之处。这个路由从未记录是谁修改了角色。
      </p>
      <p class="lede technical">
        <code>evlog map</code> 检测到新的身份验证路由缺少 <code>log.audit()</code>。在 evlog GitHub Action 中将 <code>min-score</code> 设为 77。项目得分为 74 时，这项必需检查会失败。
      </p>
    </div>

    <div class="fig g12">
      <div class="pr">
        <div class="before" data-fade="t">
          <div class="tl cmt" aria-label="提交">
            <div class="gut">
              <svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3.5" /></svg>
            </div>
            <p>批量更改角色<code>3e9b1d4</code></p>
          </div>
        </div>
        <article class="tl cm" aria-label="github-actions 的评论">
          <div class="gut">
            <span class="av"><i class="gha" /></span>
          </div>
          <div class="box">
            <header class="hd">
              <b>github-actions</b><span class="bot">bot</span><span>2 分钟前评论</span>
            </header>
            <div class="md">
              <h3 data-focal>
                可观测性评分 · <span class="n">74</span>
              </h3>
              <div class="alert">
                <p class="at">
                  <svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 1.5h5l4 4v5l-4 4h-5l-4-4v-5z" /><path d="M8 4.5v4" /><path d="M8 10.5v1" /></svg>低于最低分 77
                </p>
                <strong>新的批量角色路由缺少 <code>log.audit()</code> 调用</strong>
              </div>
              <p class="story">
                这个团队要求合并前通过 evlog 检查。记录管理员及其更改的角色，然后重新运行检查。
              </p>
              <p class="technical">
                已插桩 23 个 · 部分插桩 2 个 · 未记录 9 个
              </p>
              <details class="technical" open>
                <summary><svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 6.5l3.5 3.5 3.5-3.5" /></svg>优先修复（3）</summary>
                <ul>
                  <li><code>ALL /api/auth/:all*</code> <code>server/api/auth/[...all].ts:1</code>: <code>wide-event</code>, <code>context</code>, <code>audit</code></li>
                  <li class="new">
                    <code>POST /api/auth/roles/bulk</code> <code>server/api/auth/roles/bulk.post.ts:1</code>: <code>wide-event</code>, <code>context</code>, <code>audit</code>
                  </li>
                  <li><code>GET /api/auth/session</code> <code>server/api/auth/session.get.ts:11</code>: <code>wide-event</code>, <code>context</code>, <code>audit</code></li>
                </ul>
              </details>
              <p class="sub">
                <NuxtLink to="/cli/map" prefetch-on="interaction">
                  evlog map
                </NuxtLink> · <NuxtLink to="/cli/scoring" prefetch-on="interaction">
                  评分方式
                </NuxtLink> · <NuxtLink to="/cli/rules" prefetch-on="interaction">
                  各检查项的要求
                </NuxtLink>
              </p>
            </div>
          </div>
        </article>

        <section class="tl mb technical" aria-label="检查">
          <div class="gut">
            <span class="st"><svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7" /></svg></span>
          </div>
          <div class="box">
            <div class="mh">
              <b>部分检查未通过</b><span>2 项失败，1 项成功</span>
            </div>
            <ul class="checks">
              <li class="no focal" data-focal>
                <svg class="ico" viewBox="0 0 16 16" aria-label="未通过"><circle cx="8" cy="8" r="6.5" /><path d="M5.5 5.5l5 5M10.5 5.5l-5 5" /></svg><span class="t"><b>evlog map</b> 74 · 需要改进 · 低于最低分 77</span><i class="lead" /></li>
              <li class="no">
                <svg class="ico" viewBox="0 0 16 16" aria-label="未通过"><circle cx="8" cy="8" r="6.5" /><path d="M5.5 5.5l5 5M10.5 5.5l-5 5" /></svg><span class="t"><b>Observability / map (pull_request)</b> 41 秒后失败</span>
              </li>
              <li class="ok">
                <svg class="ico" viewBox="0 0 16 16" aria-label="通过"><circle cx="8" cy="8" r="6.5" /><path d="M5.5 8l2 2 3-3.5" /></svg><span class="t"><b>CI / typecheck (pull_request)</b> 52 秒后成功</span>
              </li>
            </ul>
            <div class="mf">
              <b>无法合并</b><span>必须先通过 evlog map 检查。</span><button class="mbtn" type="button" disabled>
                合并拉取请求
              </button>
            </div>
          </div>

          <aside class="card pop" data-focal aria-label="针对新入口点运行 evlog map"><span class="r-cardh"><span class="p">$</span>evlog map <span class="f">server/api/auth/roles/bulk.post.ts</span></span><div class="in"><div class="ep">
            <span>POST&nbsp;&nbsp;&nbsp;/api/auth/roles/bulk A</span><span>20/100</span>
          </div><div class="k">
            标为敏感的原因
          </div><div class="why">
            身份验证：路径包含 "auth"
          </div><div class="k">
            建议写法 · Nuxt
          </div><div class="shape"><span>export default defineEventHandler(async (event) =&gt; {</span>
            <span class="add">{{ spaces(2) }}const log = useLogger(event)</span>
            <span class="add">{{ spaces(2) }}log.set({ user: { id }, order: { id, total } })</span>
            <span class="add">{{ spaces(2) }}log.audit({</span>
            <span class="add">{{ spaces(4) }}action: 'auth.roles.bulk',</span>
            <span class="add">{{ spaces(4) }}actor: { type: 'user', id: user.id },</span>
            <span class="add">{{ spaces(2) }}})</span>
            <span>})</span></div><div class="gain">
            ▲ 修复此入口点后 <b>20 → 100</b>
          </div></div></aside>
        </section>
      </div>
    </div>
  </section>
</template>

<style>
/* One crop of a pull request: the comment the evlog action posts, the checks box under it, and the evlog map view of
   the new entry point laid over the checks box. The crop runs the full grid and sits on the ground; its boxes nest at
   the small radius. The card lies over the merge box's empty right, from column 7 to 24 px inside the box's right
   edge, and hangs --hang under the crop. */
.lp #pr {
  .mo &:not(.in) .alert { translate: 0 8px; opacity: .35; }
  .mo &.in .alert { transition: translate .5s var(--ease) .2s, opacity .5s var(--ease) .2s; }
  .fig { container-type: inline-size; padding-bottom: var(--sp96); }
  /* the crop sits on the ground, outlined by a ring; the pull request runs on above it, so the ring and the first
     timeline item fade in from the top over --fade, and the comment starts below the band */
  .pr { position: relative; grid-column: 1 / -1; padding: 0 var(--sp24) var(--sp24); --fade: 72px; }
  .pr::before { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 0 var(--hair) var(--edge); pointer-events: none;
    -webkit-mask-image: linear-gradient(to bottom, transparent, #000 var(--fade)); mask-image: linear-gradient(to bottom, transparent, #000 var(--fade)); }
  /* the gap under the commit is padding, so the rail through it stays inside the masked box */
  .pr > .before { padding: var(--sp24) 0; -webkit-mask-image: linear-gradient(to bottom, transparent, #000 var(--fade)); mask-image: linear-gradient(to bottom, transparent, #000 var(--fade)); }

  /* one timeline item: a 32 px gutter mark, 24 px, then its box */
  .tl { position: relative; display: grid; grid-template-columns: 32px minmax(0, 1fr); column-gap: var(--sp24); }
  .tl + .tl { margin-top: var(--sp24); }
  /* the rail: one hairline from above the crop, through the commit, the bot's avatar, down to the merge status */
  .cm .gut::after { content: ""; position: absolute; left: 16px; top: 32px; bottom: -24px; width: 1px; background: var(--rule-2); }
  .cmt .gut::after { content: ""; position: absolute; left: 16px; top: -24px; bottom: -24px; width: 1px; background: var(--rule-2); }
  .gut { position: relative; }
  .gut .av, .gut .st { display: grid; place-items: center; width: 32px; height: 32px; border: var(--hair) solid var(--edge); border-radius: 50%; color: var(--fg-2); background: var(--ground); }
  .box { min-width: 0; border: var(--hair) solid var(--edge); }

  /* the commit the comment answers: a 16 px commit mark on the rail, the message, the short sha */
  .cmt { align-items: center; height: 32px; }
  .cmt .gut { height: 32px; display: grid; place-items: center; }
  .cmt .gut .ico { position: relative; z-index: 1; color: var(--fg-3); background: var(--ground); }
  .cmt p { display: flex; align-items: baseline; gap: var(--sp12); font: var(--t-ui); color: var(--fg-2); white-space: nowrap; }
  .cmt p code { font: var(--t-code); color: var(--fg-3); }

  .gha { display: block; width: 16px; height: 16px; flex: none; background: currentColor; -webkit-mask: url(/landing/github-actions.svg) center / contain no-repeat; mask: url(/landing/github-actions.svg) center / contain no-repeat; }
  .ico { display: block; width: 16px; height: 16px; flex: none; }
  .ico circle, .ico path { fill: none; stroke: currentColor; }

  /* ── the comment ── */
  .hd { display: flex; flex-wrap: wrap; align-items: center; gap: 0 var(--sp8); white-space: nowrap; padding: var(--sp12) var(--sp16); background: var(--lift-1); border-bottom: var(--hair) solid var(--rule-2); font: var(--t-ui); color: var(--fg-2); }
  .hd b { font-weight: 500; color: var(--fg); }
  .box a { color: inherit; text-decoration: none; }
  .hd .bot { padding: 0 var(--sp8); box-shadow: inset 0 0 0 var(--hair) var(--line); font: 400 12px/20px var(--sans); }
  .md { padding: var(--sp16); font: var(--t-ui); color: var(--fg-2); }
  .md h3 { font: var(--t-head); letter-spacing: var(--tr-head); color: var(--fg); }
  .md > * + * { margin-top: var(--sp16); }
  .alert { padding-left: var(--sp16); border-left: 2px solid var(--diff-del-fg); }
  .md h3 .n, .alert strong code { color: var(--diff-del-fg); }
  .alert .at { display: flex; align-items: center; gap: var(--sp8); font-weight: 500; color: var(--diff-del-fg); }
  .alert strong { display: block; margin-top: var(--sp8); font-weight: 500; color: var(--fg); }
  details summary { display: flex; width: fit-content; align-items: center; gap: var(--sp8); list-style: none; color: var(--ink-blue); cursor: pointer; }
  details:not([open]) summary svg { transform: rotate(-90deg); }
  details summary::-webkit-details-marker { display: none; }
  details ul { margin-top: var(--sp8); padding-left: var(--sp20); }
  details li { font: 400 14px/24px var(--sans); color: var(--fg-3); }
  details li::marker { color: var(--line); }
  details li + li { margin-top: var(--sp4); }
  /* Fix first is the action's real markdown, which GitHub draws as a row of inline-code chips. Here the code keeps its
     face without the chips, and the tone sets the reading order: the route, then its file, then the checks it fails.
     The PR's own handler is one step brighter. */
  .md code { font: 400 12px/20px var(--mono); color: var(--fg-3); white-space: nowrap; }
  .md li > code:first-child { color: var(--fg-2); margin-right: var(--sp8); }
  .md li.new > code:first-child { color: var(--ink-blue); }
  .md li.new code { color: var(--fg-2); }
  /* routes and paths may wrap on a phone; check ids never break */
  .md li > code:nth-child(-n+2) { white-space: normal; overflow-wrap: anywhere; }
  .md .sub { font: 400 12px/20px var(--sans); color: var(--fg-3); }
  .md .sub a { color: var(--ink-blue); }
  .md .sub a:hover { text-decoration: underline; }

  /* ── the merge box ── */
  .mb .gut .st { color: var(--fg); }
  .mh { padding: var(--sp16); border-bottom: var(--hair) solid var(--edge); font: var(--t-ui); }
  .mh b, .mf b { display: block; font-weight: 500; color: var(--fg); }
  .mh span, .mf span { display: block; color: var(--fg-3); }
  .checks { list-style: none; }
  .checks li { position: relative; display: flex; align-items: center; gap: var(--sp8); height: 40px; padding: 0 var(--sp16); font: var(--t-ui); color: var(--fg-3); white-space: nowrap; }
  .checks li + li { border-top: var(--hair) solid var(--rule); }
  .checks .ok .ico { color: var(--diff-add-fg); }
  .checks .no .ico { color: var(--diff-del-fg); }
  .checks b { font-weight: 500; color: var(--fg); margin-right: var(--sp4); }
  .checks .focal { background: var(--lift-1); box-shadow: inset 1px 0 0 var(--accent); color: var(--fg-2); }
  /* the leader ends on the card's left border, where the dot sits; it is drawn 19 px down the 40 px row so it fills one whole pixel row.
     The row's inner right edge is 49 px inside the crop's (24 padding, 24 for the box's own inset, 1 border) */
  .checks .focal { padding-right: calc(100cqw - 48px - 1px - (6 * (100cqw + 24px) / 12 - 24px)); }
  .checks .lead { position: relative; z-index: 2; flex: 1; align-self: stretch; margin-left: var(--sp8); background: linear-gradient(var(--accent), var(--accent)) 0 19px / 100% 1px no-repeat; transform-origin: left; }
  .mf { padding: var(--sp16); border-top: var(--hair) solid var(--edge); font: var(--t-ui); }
  /* the merge button GitHub greys out while a required check fails */
  .mbtn { display: inline-flex; align-items: center; height: 32px; margin-top: var(--sp16); padding: 0 var(--sp12); background: var(--surface); box-shadow: inset 0 0 0 var(--hair) var(--edge); font: 500 14px/20px var(--sans); color: var(--fg-3-lift); cursor: not-allowed; }

  /* ── the card: evlog map <file> for the entry point the check names, laid over the merge box ──
     Its entry line sits on the focal row's centre: row centre 94 px under the box top, entry centre 62 px under the card top. */
  .mb { --row: 94px; --entry: 62px; }
  .card { position: absolute; z-index: 1; top: calc(var(--row) - var(--entry)); left: calc(6 * (100cqw + 24px) / 12 - 24px); width: calc(100cqw - 48px - 24px - (6 * (100cqw + 24px) / 12 - 24px));
    font: var(--t-code); color: var(--fg-2); white-space: nowrap; --ci: var(--sp16); --fg-3: var(--fg-3-lift); }
  .card::before { content: ""; position: absolute; left: -3.5px; top: calc(var(--entry) - 3.5px); width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
  .card .r-cardh .p { color: var(--fg-3); }
  .card .in { padding: var(--sp12) var(--ci) var(--sp16); }
  .card .ep { display: flex; justify-content: space-between; color: var(--fg); }
  .card .k { margin-top: var(--sp8); }
  .card .why { padding-left: var(--sp8); border-left: var(--hair) solid var(--line); }
  /* the suggested shape against the handler as it is: it has no logger, so every evlog line is an addition */
  .card .shape { margin: var(--sp4) calc(-1 * var(--ci)) 0; white-space: normal; }
  .card .shape > span { position: relative; display: block; padding: 0 var(--ci) 0 calc(var(--ci) + var(--sp16)); white-space: pre; }
  .card .shape > .add { background: var(--diff-add-bg); color: var(--fg); }
  .card .shape > .add::before { content: "+"; position: absolute; left: var(--ci); color: var(--diff-add-mark); }
  .card .gain { margin-top: var(--sp8); }
  .card .gain b { font-weight: 400; color: var(--fg); }

  /* once on enter: the leader runs from the failing check to its fix, then the dot lands */
  .mo &:not(.in) .lead { transform: scaleX(0); }
  .mo &:not(.in) .card::before { opacity: 0; }
  .mo &.in .lead { transition: transform .7s var(--ease); }
  .mo &.in .card::before { transition: opacity .3s var(--ease) .55s; }

  /* from 1180 down the card is five narrow columns: the command breaks before its path, so the header is always two
     lines and the entry line sits 16 px lower; long code lines wrap under a hanging indent */
  @media (max-width: 1180px) {
    .mb { --entry: 78px; }
    .card .r-cardh { flex-wrap: wrap; row-gap: 0; height: auto; padding-block: var(--sp8); }
    .card .r-cardh .f { flex-basis: 100%; }
    .card .shape { white-space: normal; }
    .card .shape > span { padding-left: calc(var(--ci) + var(--sp32)); text-indent: calc(-1 * var(--sp16)); white-space: pre-wrap; }
  }
  @media (max-width: 1024px) {
    .fig { container-type: normal; padding-bottom: 0; }
    .pr { grid-column: 1 / -1; padding: 0 var(--sp12) var(--sp12); --fade: 56px; }
    .pr > .before { padding: var(--sp12) 0 var(--sp16); }
    .tl { grid-template-columns: minmax(0, 1fr); }
    .tl + .tl { margin-top: var(--sp16); }
    .gut, .cmt .gut, .checks .lead, .card::before { display: none; }
    .md { padding: var(--sp12); }
    .hd { padding: var(--sp12); }
    .checks li { padding: 0 var(--sp12); }
    .checks li .d { display: none; }
    .checks li { height: auto; min-height: 40px; padding-block: var(--sp8); white-space: normal; align-items: flex-start; }
    .checks li > span.t { display: block; }
    .mh, .mf { padding: var(--sp12); }
    .card { position: relative; top: auto; left: auto; width: auto; margin-top: var(--sp16); white-space: normal; --ci: var(--sp12); }
    .card .shape { white-space: normal; }
    .card .r-cardh { height: auto; min-height: 40px; padding-block: var(--sp8); white-space: normal; overflow-wrap: anywhere; }
    .card .r-cardh { padding-inline: var(--sp12); }
    .card .shape > span { padding-left: var(--sp40); text-indent: calc(-1 * var(--sp16)); white-space: pre-wrap; }
    .card .ep { flex-wrap: wrap; column-gap: var(--sp8); }
    .checks .focal { padding-right: var(--sp12); }
  }
}
</style>
