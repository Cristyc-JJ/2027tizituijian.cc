<script setup lang="ts">
import { brands, featuredBrand, tierABrands, tierBBrands } from '../../data/brands'
import JellyButton from './JellyButton.vue'
import BrandCard from './BrandCard.vue'
</script>

<template>
  <div class="r27-root">
    <!-- 第一部分：年度精选推荐（边缘节点 EdgeNova） -->
    <section class="r27-featured surface-aurora" aria-label="年度精选推荐：边缘节点 EdgeNova">
      <div class="r27-feat-grid">
        <div class="r27-feat-main">
          <div class="r27-feat-head">
            <div class="ic-logo-well r27-feat-logo">
              <img :src="featuredBrand.logo" alt="边缘节点 EdgeNova 官方 Logo" />
            </div>
            <div>
              <div class="r27-tags">
                <span class="ic-chip ic-chip-promo">TOP 1 · 本站唯一商业主推</span>
                <span class="ic-chip ic-chip-mist">S 级档案 · 核验 {{ featuredBrand.verifiedAt }}</span>
              </div>
              <h2>边缘节点 EdgeNova</h2>
            </div>
          </div>

          <p class="r27-feat-desc">{{ featuredBrand.summary }}</p>

          <dl class="r27-specs">
            <div><dt>线路资料</dt><dd>{{ featuredBrand.lineInfo }}</dd></div>
            <div><dt>协议支持</dt><dd>{{ featuredBrand.protocols }}</dd></div>
            <div><dt>设备限制</dt><dd>{{ featuredBrand.deviceLimit }}</dd></div>
            <div><dt>适用人群</dt><dd>{{ featuredBrand.bestFor }}</dd></div>
          </dl>

          <div class="r27-dual-notes">
            <div>
              <strong>核心优势</strong>
              <ul>
                <li v-for="p in featuredBrand.pros" :key="p">{{ p }}</li>
              </ul>
            </div>
            <div>
              <strong>注意事项</strong>
              <ul>
                <li v-for="c in featuredBrand.cons" :key="c">{{ c }}</li>
              </ul>
            </div>
          </div>

          <div class="r27-cta">
            <JellyButton :href="featuredBrand.registerUrl" external sponsored variant="primary">
              前往边缘节点官方注册 ↗
            </JellyButton>
            <JellyButton href="/brands/edgenova/" variant="soft">查看详细评测档案</JellyButton>
          </div>
          <p class="r27-disc">商业披露：本站与边缘节点存在商业推广合作关系；优惠券与价格均以官方结算页为准。</p>
        </div>

        <div class="r27-feat-plans">
          <div class="r27-plan surface-crystal">
            <span class="ic-chip ic-chip-promo">年付优惠套餐 · 折算最低</span>
            <h3>45GB/月 年付方案</h3>
            <div class="r27-price">约 5.9元<span>/月</span></div>
            <p>使用优惠券后的月均折算参考价格，<strong>不是实际月付价格</strong>；最终实付以官方结算页为准。</p>
          </div>
          <div class="r27-plan surface-pearl">
            <span class="ic-chip">实际月付 · 新手试水</span>
            <h3>限时体验月付</h3>
            <div class="r27-price">15元<span>/月</span></div>
            <p>适合首次测试本地电信/联通/移动宽带与客户端兼容性的低门槛月付入口。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 第二部分：完整 12 家品牌排行榜（桌面端表格 / 移动端卡片） -->
    <section class="r27-full-sec" id="full-12">
      <div class="r27-sec-head">
        <span class="ic-chip">完整 12 家品牌排行榜</span>
        <h2>2027 年度 12 家机场品牌横向总榜</h2>
        <p>所有品牌均提供独立档案页链接与官方注册入口；缺失字段统一标记「以官网实时档位为准 / 待核验」，绝不虚构评分或测速数据。</p>
      </div>

      <!-- Desktop Table -->
      <div class="r27-table-wrap surface-crystal">
        <table class="r27-table">
          <thead>
            <tr>
              <th>序号</th>
              <th>品牌</th>
              <th>级别</th>
              <th>线路与节点</th>
              <th>起步价格 / 重点套餐</th>
              <th>协议支持</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(b, idx) in brands" :key="b.slug" :class="{ 'is-top': b.isFeatured }">
              <td class="r27-rank">{{ String(idx + 1).padStart(2, '0') }}</td>
              <td>
                <a :href="`/brands/${b.slug}/`" class="r27-brand-cell">
                  <div class="ic-logo-well r27-mini-logo">
                    <img :src="b.logo" :alt="b.name + ' Logo'" loading="lazy" />
                  </div>
                  <div class="r27-brand-name">
                    <strong>{{ b.name }}</strong>
                    <span>{{ b.englishName }}</span>
                  </div>
                </a>
              </td>
              <td>
                <span class="ic-chip" :class="b.isFeatured ? 'ic-chip-promo' : 'ic-chip-mist'">
                  {{ b.tier }} 级
                </span>
              </td>
              <td class="r27-line">{{ b.lineInfo }}</td>
              <td class="r27-price-cell">{{ b.startingPriceLabel }}</td>
              <td class="r27-proto">{{ b.protocols }}</td>
              <td>
                <div class="r27-ops">
                  <a :href="`/brands/${b.slug}/`" class="r27-op-link">评测</a>
                  <a
                    :href="b.registerUrl"
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    class="r27-op-reg"
                  >
                    注册↗
                  </a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile Vertical Cards -->
      <div class="r27-mobile-list">
        <BrandCard v-for="b in brands" :key="b.slug" :brand="b" compact />
      </div>
    </section>

    <!-- 第三部分：S / A / B 分级榜单 -->
    <section class="r27-tier-sec" id="tier-list">
      <div class="r27-sec-head">
        <span class="ic-chip ic-chip-mist">S / A / B 分级榜单</span>
        <h2>按公开资料完整度与适用定位分级</h2>
        <p>S 级为本站唯一商业推广主推品牌（已披露合作关系）；A 级为公开套餐梯度完整对比池；B 级为部分流量/并发字段仍待核验的扩展对比池。</p>
      </div>

      <div class="r27-tier-block">
        <h3>S 级 · 重点推荐品牌（1 家 · 商业推广）</h3>
        <div class="r27-s-wide">
          <BrandCard :brand="featuredBrand" />
        </div>
      </div>

      <div class="r27-tier-block">
        <h3>A 级 · 综合对比品牌（5 家）</h3>
        <div class="r27-card-grid">
          <BrandCard v-for="b in tierABrands" :key="b.slug" :brand="b" compact />
        </div>
      </div>

      <div class="r27-tier-block">
        <h3>B 级 · 资料待补充或适用场景较窄的对比品牌（6 家）</h3>
        <div class="r27-card-grid">
          <BrandCard v-for="b in tierBBrands" :key="b.slug" :brand="b" compact />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.r27-root {
  display: flex;
  flex-direction: column;
  gap: 38px;
  margin: 18px 0 36px;
}

.r27-featured {
  padding: clamp(22px, 3vw, 32px);
  border-radius: var(--ic-r-xl);
}

.r27-feat-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 24px;
  align-items: start;
}

.r27-feat-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 12px;
}

.r27-feat-logo {
  width: 56px;
  height: 56px;
  min-width: 56px;
  border-radius: 18px;
  padding: 6px;
}

.r27-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}

.r27-feat-head h2 {
  margin: 0 !important;
  padding: 0 !important;
  background: none !important;
  font-size: 24px !important;
  color: var(--ic-ink) !important;
}

.r27-feat-desc {
  margin: 0 0 14px !important;
  font-size: 14px !important;
  line-height: 1.72 !important;
  color: var(--ic-ink-soft) !important;
}

.r27-specs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 8px;
  margin: 0 0 14px;
}

.r27-specs > div {
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.78);
}

.r27-specs dt {
  font-size: 11px;
  font-weight: 700;
  color: var(--ic-aurora-deep);
}

.r27-specs dd {
  margin: 2px 0 0;
  font-size: 12.5px;
  line-height: 1.48;
  color: var(--ic-ink-soft);
}

.r27-dual-notes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
  margin-bottom: 16px;
  font-size: 12.5px;
  line-height: 1.6;
}

.r27-dual-notes > div {
  padding: 12px 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.72);
}

.r27-dual-notes strong {
  display: block;
  color: var(--ic-ink);
  margin-bottom: 4px;
}

.r27-dual-notes ul {
  margin: 0 !important;
  padding-left: 16px !important;
  color: var(--ic-ink-soft);
}

.r27-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.r27-disc {
  margin: 10px 0 0 !important;
  font-size: 12px !important;
  color: var(--ic-muted) !important;
}

.r27-feat-plans {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.r27-plan {
  padding: 18px 20px;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.r27-plan h3 {
  margin: 4px 0 0 !important;
  font-size: 16px !important;
  color: var(--ic-ink) !important;
}

.r27-price {
  font-size: 26px;
  font-weight: 800;
  color: var(--ic-aurora-deep);
}

.r27-price span {
  font-size: 13px;
  color: var(--ic-muted);
}

.r27-plan p {
  margin: 0 !important;
  font-size: 12.5px !important;
  line-height: 1.6 !important;
  color: var(--ic-ink-soft) !important;
}

/* Section Headers */
.r27-sec-head h2 {
  margin: 10px 0 6px !important;
  padding: 0 !important;
  background: none !important;
  font-size: 22px !important;
}

.r27-sec-head p {
  margin: 0 0 16px !important;
  font-size: 14px !important;
  color: var(--ic-ink-soft) !important;
}

/* Desktop Table */
.r27-table-wrap {
  padding: 12px 14px;
  border-radius: var(--ic-r-lg);
  overflow-x: auto;
}

.r27-table {
  width: 100%;
  min-width: 720px;
  border-collapse: separate;
  border-spacing: 0 8px;
}

.r27-table th {
  font-size: 12px;
  font-weight: 700;
  color: var(--ic-muted);
  padding: 8px 10px;
  text-align: left;
  white-space: nowrap;
}

.r27-table tbody tr {
  background: var(--ic-pearl);
  box-shadow: var(--ic-sh-pearl-sm);
}

.r27-table tbody tr.is-top {
  background: linear-gradient(90deg, rgba(221, 235, 255, 0.55), var(--ic-pearl));
}

.r27-table td {
  padding: 11px 10px;
  font-size: 12.5px;
  color: var(--ic-ink-soft);
  vertical-align: middle;
}

.r27-table td:first-child {
  border-radius: 14px 0 0 14px;
}

.r27-table td:last-child {
  border-radius: 0 14px 14px 0;
}

.r27-rank {
  font-weight: 800;
  color: var(--ic-aurora-deep);
  font-size: 14px;
}

.r27-brand-cell {
  display: flex;
  align-items: center;
  gap: 9px;
  text-decoration: none !important;
}

.r27-mini-logo {
  width: 36px;
  height: 36px;
  min-width: 36px;
  border-radius: 12px;
  padding: 4px;
}

.r27-brand-name {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.r27-brand-name strong {
  color: var(--ic-ink);
  font-size: 13.5px;
}

.r27-brand-name span {
  color: var(--ic-muted);
  font-size: 11px;
}

.r27-line,
.r27-price-cell,
.r27-proto {
  line-height: 1.45;
}

.r27-price-cell {
  color: var(--ic-aurora-deep);
  font-weight: 600;
}

.r27-ops {
  display: flex;
  flex-direction: column;
  gap: 4px;
  white-space: nowrap;
}

.r27-op-link,
.r27-op-reg {
  font-size: 12px;
  font-weight: 700;
  text-decoration: none !important;
}

.r27-op-link {
  color: var(--ic-ink) !important;
}

.r27-op-reg {
  color: var(--ic-aurora-deep) !important;
}

.r27-mobile-list {
  display: none;
  flex-direction: column;
  gap: 14px;
}

.r27-tier-block {
  margin-top: 18px;
}

.r27-tier-block h3 {
  margin: 0 0 12px !important;
  font-size: 16.5px !important;
  color: var(--ic-ink) !important;
}

.r27-s-wide {
  width: 100%;
}

.r27-card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 16px;
}

@media (max-width: 900px) {
  .r27-feat-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .r27-table-wrap {
    display: none;
  }
  .r27-mobile-list {
    display: flex;
  }
}
</style>
