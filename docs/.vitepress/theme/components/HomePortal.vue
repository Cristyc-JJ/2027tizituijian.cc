<script setup lang="ts">
import { ref } from 'vue'
import { brands, featuredBrand } from '../../data/brands'
import { aiTools } from '../../data/ai-tools'
import { clientsList } from '../../data/clients'
import { faqList } from '../../data/faq'

import CrystalHero from './CrystalHero.vue'
import GlassCard from './GlassCard.vue'
import JellyButton from './JellyButton.vue'
import BrandCard from './BrandCard.vue'
import PricingPanel from './PricingPanel.vue'
import ArticleCard from './ArticleCard.vue'

const previewAi = aiTools.slice(0, 12)
const previewClients = clientsList.filter((c) => c.logo).slice(0, 10)
const previewFaqs = faqList.slice(0, 5)
const openFaq = ref<string>('f01')

const brandFilter = ref<'ALL' | 'S' | 'A' | 'B'>('ALL')
const visibleBrands = () => {
  if (brandFilter.value === 'ALL') return brands
  return brands.filter((b) => b.tier === brandFilter.value)
}

const curatedArticles = [
  { tag: '年度榜单', title: '2027梯子推荐排行榜：十二家品牌建档与选购逻辑', summary: '拆解 S/A/B 分级规则、商业推广披露以及如何理性使用公开参考资料。', href: '/articles/a01-2027-tizi-ranking/', meta: 'A类核心' },
  { tag: '选购指南', title: '2027年度梯子选购指南：预算、流量、地区与客户端四步法', summary: '面向零基础和进阶用户的系统决策框架，先算每 GB 真实成本再下单。', href: '/articles/a02-2027-buying-guide/', meta: 'A类核心' },
  { tag: '低价澄清', title: '边缘节点 EdgeNova 深度评测：限时体验月付 15元与年付折算澄清', summary: '明确区分实际月付价 15元/月 与年付叠加优惠券折算约 5.9元/月。', href: '/articles/a12-edgenova-review/', meta: '主推档案' },
  { tag: 'AI 编程', title: 'Claude Code、Codex CLI、Cursor 终端代理配置指南', summary: '解决 AI 编程工具不走普通系统代理的问题，涵盖 TUN 与环境变量。', href: '/articles/c07-ai-coding-cli-proxy/', meta: 'C类工具' },
]
</script>

<template>
  <div class="hp-ic-root">
    <!-- 第一屏：CrystalHero（极简导航 + H1 + 副标题 + 搜索 + 2 CTA + 3D 珍珠球冰晶板） -->
    <CrystalHero />

    <div class="ic-shell hp-flow">
      <!-- 第二屏：年度梯子精选榜单（突出边缘节点 EdgeNova） -->
      <section class="hp-screen ic-reveal">
        <div class="hp-head">
          <span class="ic-chip">第二屏 · 年度梯子精选榜单</span>
          <h2>2027 年度精选与主推档案</h2>
          <p>坚持透明商业披露与真实公开数据口径，不虚构任何测速分数或第三方认证。</p>
        </div>

        <div class="hp-edge-hero surface-aurora">
          <div class="eh-copy">
            <div class="eh-chips">
              <div class="ic-logo-well eh-logo"><img :src="featuredBrand.logo" alt="边缘节点 EdgeNova 官方 Logo" /></div>
              <span class="ic-chip ic-chip-promo">S 级 · 唯一商业推广主推</span>
              <span class="ic-chip ic-chip-mist">最低约 5.9元/月（45GB 年付用券）</span>
            </div>
            <h3>边缘节点 EdgeNova</h3>
            <p>{{ featuredBrand.summary }}</p>
            <div class="eh-actions">
              <JellyButton :href="featuredBrand.registerUrl" external sponsored variant="primary">
                前往官方注册 / 结算页 ↗
              </JellyButton>
              <JellyButton href="/2027-ranking/" variant="soft">查看2027完整排行榜</JellyButton>
            </div>
            <p class="eh-disc">商业披露：包含推广合作链接；优惠券与实际价格以官方结算页面为准。</p>
          </div>

          <div class="eh-plans">
            <div class="eh-plan surface-crystal">
              <span class="ic-chip ic-chip-promo">全站最吸睛 · 年付用券折算</span>
              <strong>年付优惠套餐（45GB/月）</strong>
              <div class="eh-price">约 5.9元<span>/月</span></div>
              <p><strong>45GB/月</strong>。按年付套餐叠加优惠券后的月均折算参考价，<strong>非实际月付价格</strong>。</p>
            </div>
            <div class="eh-plan surface-pearl">
              <span class="ic-chip">实际月付 · 新手试水</span>
              <strong>限时体验月付</strong>
              <div class="eh-price">15元<span>/月</span></div>
              <p>实际月付价格，适合首次试水验证本地网络与客户端兼容性。</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 第三屏：2026 年度测评总结（年度报告式排版） -->
      <section class="hp-screen ic-reveal">
        <div class="hp-head row">
          <div>
            <span class="ic-chip ic-chip-mist">第三屏 · 年度报告</span>
            <h2>2026 年度测评总结与资料沉淀</h2>
          </div>
          <a href="/2026-review/" class="hp-more">阅读完整报告 →</a>
        </div>

        <div class="report-grid">
          <GlassCard surface="pearl" padding="28px">
            <span class="rp-idx">01</span>
            <h3>价格口径全面透明化</h3>
            <p>交叉核验两家公开参考站后发现，同一品牌年付与不限时包常有口径差异；本站强制区分“实际月付”与“年付折算”。</p>
          </GlassCard>
          <GlassCard surface="crystal" padding="28px">
            <span class="rp-idx">02</span>
            <h3>客户端向双内核集中</h3>
            <p>原版 Clash for Windows 已停更，主流社区全面转向持续维护的 Mihomo（Clash Meta）与 sing-box 生态。</p>
          </GlassCard>
          <GlassCard surface="pearl" padding="28px">
            <span class="rp-idx">03</span>
            <h3>AI 地区与 TUN 成刚需</h3>
            <p>ChatGPT、Claude、Gemini、Cursor 等工具对出口地区与虚拟网卡模式提出明确要求，不能只看单一网页打开速度。</p>
          </GlassCard>
        </div>
      </section>

      <!-- 第四屏：2027 梯子选购指南（场景式布局） -->
      <section class="hp-screen ic-reveal">
        <div class="hp-head row">
          <div>
            <span class="ic-chip">第四屏 · 场景化选购</span>
            <h2>2027 梯子选购指南</h2>
          </div>
          <a href="/2027-guide/" class="hp-more">完整选购指南 →</a>
        </div>

        <div class="scene-bento">
          <a href="/beginner-guide/" class="scene-big surface-aurora ic-sheen">
            <span class="ic-chip">新手从零入门</span>
            <h3>先月付试水，再决定长期订阅</h3>
            <p>覆盖官方客户端下载、订阅导入、规则分流与避开高价年付陷阱的完整四步流程。</p>
            <span class="scene-cta">进入新手指南 →</span>
          </a>

          <div class="scene-side">
            <a href="/cheap-tizi/" class="scene-tile surface-pearl ic-sheen">
              <span class="ic-chip ic-chip-mist">低预算 / 学生党</span>
              <h3>便宜梯子专题</h3>
              <p>用每 GB 单价与流量倍率拆解“真低价”和“折算价”。</p>
            </a>
            <a href="/stable-tizi/" class="scene-tile surface-pearl ic-sheen">
              <span class="ic-chip ic-chip-mist">远程办公 / AI</span>
              <h3>稳定梯子专题</h3>
              <p>晚高峰丢包、IPLC/IEPL 专线与主力+备用双线组合。</p>
            </a>
          </div>
        </div>
      </section>

      <!-- 第五屏：十二家品牌档案（分类筛选 + 资料卡） -->
      <section class="hp-screen ic-reveal">
        <div class="hp-head row">
          <div>
            <span class="ic-chip">第五屏 · 品牌档案库</span>
            <h2>十二家机场品牌档案</h2>
          </div>
          <div class="filter-pills">
            <button
              v-for="t in (['ALL', 'S', 'A', 'B'] as const)"
              :key="t"
              type="button"
              class="f-pill"
              :class="{ active: brandFilter === t }"
              @click="brandFilter = t"
            >
              {{ t === 'ALL' ? '全部 12 家' : `${t} 级` }}
            </button>
          </div>
        </div>

        <div class="brands-grid">
          <BrandCard v-for="b in visibleBrands()" :key="b.slug" :brand="b" compact />
        </div>
      </section>

      <!-- 第六屏：套餐价格对比 -->
      <section class="hp-screen ic-reveal">
        <div class="hp-head row">
          <div>
            <span class="ic-chip ic-chip-mist">第六屏 · 实际成本比较</span>
            <h2>套餐价格与每 GB 折算参考</h2>
          </div>
          <a href="/pricing/" class="hp-more">完整套餐库 →</a>
        </div>
        <PricingPanel />
      </section>

      <!-- 第七屏：AI 工具中心 -->
      <section class="hp-screen ic-reveal">
        <div class="hp-head row">
          <div>
            <span class="ic-chip">第七屏 · AI 工具中心</span>
            <h2>36 款主流 AI 工具工具目录</h2>
          </div>
          <a href="/ai/" class="hp-more">浏览全部 36 款 →</a>
        </div>
        <div class="dir-strip surface-aurora">
          <a v-for="t in previewAi" :key="t.id" href="/ai/" class="dir-tile">
            <div class="ic-logo-well"><img :src="t.logo" :alt="t.name" loading="lazy" /></div>
            <span>{{ t.name }}</span>
          </a>
        </div>
      </section>

      <!-- 第八屏：客户端中心 -->
      <section class="hp-screen ic-reveal">
        <div class="hp-head row">
          <div>
            <span class="ic-chip ic-chip-mist">第八屏 · 客户端中心</span>
            <h2>官方开源与主流客户端下载</h2>
          </div>
          <a href="/clients/" class="hp-more">查看全部 14 款 →</a>
        </div>
        <div class="dir-strip surface-crystal">
          <a v-for="c in previewClients" :key="c.id" href="/clients/" class="dir-tile">
            <div class="ic-logo-well"><img :src="c.logo" :alt="c.name" loading="lazy" /></div>
            <span>{{ c.name }}</span>
          </a>
        </div>
      </section>

      <!-- 第九屏：精选知识库（杂志式文章封面） -->
      <section class="hp-screen ic-reveal">
        <div class="hp-head row">
          <div>
            <span class="ic-chip">第九屏 · 精选知识库</span>
            <h2>深度测评与实用指南（首期 40 篇）</h2>
          </div>
          <a href="/articles/" class="hp-more">全部 40 篇文章 →</a>
        </div>
        <div class="articles-mag">
          <ArticleCard
            v-for="art in curatedArticles"
            :key="art.href"
            :tag="art.tag"
            :title="art.title"
            :summary="art.summary"
            :href="art.href"
            :meta="art.meta"
          />
        </div>
      </section>

      <!-- 第十屏：FAQ 与最新更新 -->
      <section class="hp-screen ic-reveal">
        <div class="hp-head row">
          <div>
            <span class="ic-chip ic-chip-mist">第十屏 · FAQ 与更新</span>
            <h2>高频问题库（共 102 题）</h2>
          </div>
          <a href="/faq/" class="hp-more">展开全部 102 题 →</a>
        </div>

        <div class="faq-stack">
          <div v-for="f in previewFaqs" :key="f.id" class="faq-pill surface-pearl">
            <button type="button" class="fq-btn" @click="openFaq = openFaq === f.id ? '' : f.id">
              <span>{{ f.q }}</span>
              <span class="fq-toggle">{{ openFaq === f.id ? '−' : '+' }}</span>
            </button>
            <p v-show="openFaq === f.id" class="fq-ans">{{ f.a }}</p>
          </div>
        </div>
      </section>
    </div>

    <!-- Luxury Pearl Footer -->
    <footer class="ic-footer">
      <div class="ic-shell ic-footer-grid">
        <div>
          <strong class="ft-brand">2027梯子推荐</strong>
          <p class="ft-desc">2027tizituijian.cc · 汇总 2026 年度测评总结与 2027 梯子推荐、品牌档案、AI 工具与客户端真实资料。</p>
        </div>
        <div class="ft-cols">
          <div>
            <h4>年度与榜单</h4>
            <a href="/tizi-tuijian/">2027梯子推荐</a>
            <a href="/ranking/">2027年度排行榜</a>
            <a href="/2026-review/">2026年度总结</a>
            <a href="/2027-guide/">2027选购指南</a>
          </div>
          <div>
            <h4>资料中心</h4>
            <a href="/brands/">十二家品牌档案</a>
            <a href="/pricing/">套餐价格比较</a>
            <a href="/ai/">AI 工具库（36 款）</a>
            <a href="/clients/">客户端库（14 款）</a>
          </div>
          <div>
            <h4>透明度</h4>
            <a href="/about/">关于我们</a>
            <a href="/methodology/">核验方法论</a>
            <a href="/disclosure/">商业推广披露</a>
            <a href="/sitemap/">HTML 网站地图</a>
          </div>
        </div>
      </div>
      <div class="ic-shell ft-bottom">
        <span>© 2026–2027 2027梯子推荐 · 2027tizituijian.cc</span>
        <span>本站含商业推广链接（唯一主推：边缘节点 EdgeNova），价格与优惠券以官方结算页为准。</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.hp-ic-root {
  width: 100%;
  overflow-x: clip;
}

.hp-flow {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: clamp(56px, 7vw, 88px);
  padding-bottom: 84px;
}

.hp-screen {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.hp-head h2 {
  margin: 12px 0 6px;
  font-size: var(--ic-text-h2);
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--ic-ink);
}

.hp-head p {
  margin: 0;
  font-size: 14.5px;
  color: var(--ic-ink-soft);
}

.hp-head.row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
}

.hp-more {
  padding: 9px 18px;
  border-radius: 999px;
  background: var(--ic-pearl);
  box-shadow: var(--ic-sh-pearl-sm);
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ic-aurora-deep);
  text-decoration: none;
  transition: transform 200ms var(--ic-ease);
}

.hp-more:hover {
  transform: translateY(-2px);
}

/* Screen 2: EdgeNova Aurora Spotlight */
.hp-edge-hero {
  display: grid;
  grid-template-columns: 1.12fr 0.98fr;
  gap: 28px;
  padding: clamp(26px, 4vw, 44px);
  align-items: center;
}

.eh-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.eh-logo {
  width: 52px;
  height: 52px;
  min-width: 52px;
  border-radius: 16px;
  padding: 5px;
}

.eh-copy h3 {
  margin: 0 0 12px;
  font-size: clamp(1.7rem, 3vw, 2.3rem);
  font-weight: 800;
  color: var(--ic-ink);
}

.eh-copy p {
  margin: 0 0 22px;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--ic-ink-soft);
}

.eh-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.eh-disc {
  margin: 14px 0 0 !important;
  font-size: 12px !important;
  color: var(--ic-muted) !important;
}

.eh-plans {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.eh-plan {
  padding: 22px 24px;
  border-radius: 26px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.eh-plan strong {
  font-size: 17px;
  color: var(--ic-ink);
  margin-top: 4px;
}

.eh-price {
  font-size: 28px;
  font-weight: 800;
  color: var(--ic-aurora-deep);
}

.eh-price span {
  font-size: 14px;
  color: var(--ic-muted);
}

.eh-plan p {
  margin: 0;
  font-size: 13px;
  line-height: 1.62;
  color: var(--ic-ink-soft);
}

/* Screen 3: Report Grid */
.report-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 18px;
}

.rp-idx {
  display: inline-block;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--ic-aurora-deep);
  margin-bottom: 10px;
}

.report-grid h3 {
  margin: 0 0 8px;
  font-size: 18px;
  color: var(--ic-ink);
}

.report-grid p {
  margin: 0;
  font-size: 14px;
  line-height: 1.72;
  color: var(--ic-ink-soft);
}

/* Screen 4: Scene Bento */
.scene-bento {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 18px;
}

.scene-big {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 12px;
  padding: clamp(28px, 4vw, 40px);
  text-decoration: none;
  min-height: 250px;
}

.scene-big h3 {
  margin: 0;
  font-size: clamp(1.35rem, 2.4vw, 1.85rem);
  color: var(--ic-ink);
}

.scene-big p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.7;
  color: var(--ic-ink-soft);
  max-width: 520px;
}

.scene-cta {
  font-size: 14px;
  font-weight: 700;
  color: var(--ic-aurora-deep);
}

.scene-side {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.scene-tile {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 24px;
  text-decoration: none;
}

.scene-tile h3 {
  margin: 4px 0 0;
  font-size: 18px;
  color: var(--ic-ink);
}

.scene-tile p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--ic-ink-soft);
}

/* Screen 5: Filter Pills + Brands Grid */
.filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.f-pill {
  border: none;
  padding: 8px 16px;
  border-radius: 999px;
  background: #ffffff;
  color: #4c5a74;
  font-size: 13px;
  font-weight: 600;
  box-shadow: var(--ic-sh-pearl-sm);
  cursor: pointer;
  font-family: inherit;
  transition: all 200ms var(--ic-ease);
}

.f-pill:hover:not(.active) {
  background: var(--ic-bg-glacier);
  color: var(--ic-ink);
}

.f-pill.active {
  background: linear-gradient(160deg, #9bb8f5 0%, var(--ic-aurora) 60%, var(--ic-aurora-deep) 100%);
  color: #ffffff;
  box-shadow: var(--ic-sh-jelly);
}

.brands-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(265px, 1fr));
  gap: 18px;
}

/* Screen 7 & 8: Directory Strips */
.dir-strip {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: 14px;
  padding: 24px;
  border-radius: var(--ic-r-xl);
}

.dir-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  padding: 14px 8px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.72);
  text-decoration: none;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ic-ink);
  text-align: center;
  transition: transform 200ms var(--ic-ease), background-color 200ms ease;
}

.dir-tile:hover {
  transform: translateY(-3px);
  background: #ffffff;
}

/* Screen 9: Magazine Articles */
.articles-mag {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 18px;
}

/* Screen 10: FAQ */
.faq-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq-pill {
  border-radius: 22px;
  overflow: hidden;
}

.fq-btn {
  width: 100%;
  border: none;
  background: transparent;
  padding: 18px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  font-size: 15px;
  font-weight: 700;
  color: var(--ic-ink);
  text-align: left;
  cursor: pointer;
  font-family: inherit;
}

.fq-toggle {
  width: 28px;
  height: 28px;
  min-width: 28px;
  border-radius: 999px;
  background: var(--ic-bg-glacier);
  color: var(--ic-aurora-deep);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.fq-ans {
  margin: 0;
  padding: 0 22px 18px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--ic-ink-soft);
}

/* Footer */
.ic-footer {
  background: linear-gradient(180deg, var(--ic-bg-soft) 0%, var(--ic-bg-glacier) 100%);
  padding: 54px 0 32px;
}

.ic-footer-grid {
  display: grid;
  grid-template-columns: 1.1fr 1.6fr;
  gap: 32px;
  margin-bottom: 32px;
}

.ft-brand {
  font-size: 19px;
  color: var(--ic-ink);
}

.ft-desc {
  margin: 10px 0 0;
  font-size: 13.5px;
  line-height: 1.72;
  color: var(--ic-ink-soft);
  max-width: 340px;
}

.ft-cols {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.ft-cols h4 {
  margin: 0 0 10px;
  font-size: 13.5px;
  color: var(--ic-ink);
}

.ft-cols a {
  display: block;
  margin-bottom: 8px;
  font-size: 13px;
  color: var(--ic-ink-soft);
  text-decoration: none;
}

.ft-cols a:hover {
  color: var(--ic-aurora-deep);
}

.ft-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  font-size: 12.5px;
  color: var(--ic-muted);
}

@media (max-width: 900px) {
  .hp-edge-hero,
  .scene-bento,
  .ic-footer-grid {
    grid-template-columns: 1fr;
  }
  .ft-cols {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 520px) {
  .ft-cols {
    grid-template-columns: 1fr;
  }
  .dir-strip {
    grid-template-columns: repeat(3, 1fr);
    padding: 16px;
  }
}
</style>
