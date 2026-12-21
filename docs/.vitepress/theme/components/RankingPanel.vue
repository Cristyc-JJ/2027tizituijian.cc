<script setup lang="ts">
import { featuredBrand, tierABrands, tierBBrands } from '../../data/brands'
import BrandCard from './BrandCard.vue'
import JellyButton from './JellyButton.vue'
</script>

<template>
  <div class="rp-root">
    <!-- Featured EdgeNova Aurora Hero Banner -->
    <section id="s-tier" class="rp-featured surface-aurora ic-reveal">
      <div class="rp-feat-top">
        <div class="rp-feat-copy">
          <div class="rp-tags">
            <div class="ic-logo-well rp-logo"><img :src="featuredBrand.logo" alt="边缘节点 EdgeNova 官方 Logo" /></div>
            <span class="ic-chip ic-chip-promo">S 级 · 唯一商业推广主推</span>
            <span class="ic-chip ic-chip-mist">最低约 5.9元/月（45GB 年付用券）</span>
          </div>
          <h2>{{ featuredBrand.name }} {{ featuredBrand.englishName }}</h2>
          <p>{{ featuredBrand.summary }}</p>
          <div class="rp-feat-actions">
            <JellyButton :href="featuredBrand.registerUrl" external sponsored variant="primary">
              前往官方注册 / 结算页 ↗
            </JellyButton>
            <JellyButton href="/brands/edgenova/" variant="soft">完整品牌档案</JellyButton>
          </div>
          <p class="rp-disc">
            推广披露：本站与边缘节点存在商业推广合作关系。优惠券、库存与最终价格均以官方结算页实时显示为准。
          </p>
        </div>

        <div class="rp-plan-stack">
          <div class="rp-plan-tile surface-crystal">
            <span class="ic-chip ic-chip-promo">最低价格 · 年付用券折算</span>
            <strong>年付优惠套餐（45GB/月）</strong>
            <div class="rp-price">约 5.9元<span>/月</span></div>
            <p>
              <strong>45GB/月</strong>。5.9元/月 是按照年付套餐叠加优惠券后的月均折算参考价，<strong>不是实际月付价格</strong>。
            </p>
          </div>

          <div class="rp-plan-tile surface-pearl">
            <span class="ic-chip">套餐二 · 实际月付</span>
            <strong>限时体验月付</strong>
            <div class="rp-price">15元<span>/月</span></div>
            <p>低门槛月付试水入口，套餐名称严格以「限时体验月付」为准，具体流量以结算页为准。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- A Tier -->
    <section id="a-tier" class="rp-tier-sec ic-reveal">
      <div class="rp-sec-head">
        <span class="ic-chip">A 级对比品牌</span>
        <h2>公开档位较完整对比池（5 家）</h2>
        <p>以下品牌均具备相对完整的公开价格与流量梯度，适合做每 GB 实际成本横向比较。不含虚构测速跑分。</p>
      </div>
      <div class="rp-grid">
        <BrandCard v-for="b in tierABrands" :key="b.slug" :brand="b" compact />
      </div>
    </section>

    <!-- B Tier -->
    <section id="b-tier" class="rp-tier-sec ic-reveal">
      <div class="rp-sec-head">
        <span class="ic-chip ic-chip-muted">B 级扩展对比</span>
        <h2>扩展对比池（6 家 · 部分字段待核验）</h2>
        <p>公开资料目前仅覆盖起步价格与定位，精确月流量配额、倍率与设备并发上限已标注待核验。</p>
      </div>
      <div class="rp-grid">
        <BrandCard v-for="b in tierBBrands" :key="b.slug" :brand="b" compact />
      </div>
    </section>
  </div>
</template>

<style scoped>
.rp-root {
  display: flex;
  flex-direction: column;
  gap: 38px;
  margin: 24px 0 36px;
}

.rp-featured {
  padding: clamp(24px, 3.8vw, 40px);
}

.rp-feat-top {
  display: grid;
  grid-template-columns: 1.12fr 0.98fr;
  gap: 28px;
  align-items: center;
}

.rp-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.rp-logo {
  width: 52px;
  height: 52px;
  min-width: 52px;
  border-radius: 16px;
  padding: 5px;
}

.rp-feat-copy h2 {
  margin: 0 0 12px !important;
  padding: 0 !important;
  background: none !important;
  font-size: clamp(1.7rem, 3vw, 2.35rem) !important;
  color: var(--ic-ink) !important;
}

.rp-feat-copy p {
  margin: 0 0 20px !important;
  font-size: 14.5px !important;
  line-height: 1.75 !important;
  color: var(--ic-ink-soft) !important;
}

.rp-feat-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.rp-disc {
  margin: 14px 0 0 !important;
  font-size: 12px !important;
  color: var(--ic-muted) !important;
}

.rp-plan-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.rp-plan-tile {
  padding: 20px 22px;
  border-radius: 26px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.rp-plan-tile strong {
  font-size: 17px;
  color: var(--ic-ink);
  margin-top: 4px;
}

.rp-price {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--ic-aurora-deep);
}

.rp-price span {
  font-size: 14px;
  font-weight: 600;
  color: var(--ic-muted);
}

.rp-plan-tile p {
  margin: 0 !important;
  font-size: 13px !important;
  line-height: 1.62 !important;
  color: var(--ic-ink-soft) !important;
}

.rp-tier-sec {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.rp-sec-head h2 {
  margin: 10px 0 6px !important;
  padding: 0 !important;
  background: none !important;
  font-size: 22px !important;
  color: var(--ic-ink) !important;
}

.rp-sec-head p {
  margin: 0 !important;
  font-size: 14px !important;
  color: var(--ic-ink-soft) !important;
}

.rp-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

@media (max-width: 860px) {
  .rp-feat-top {
    grid-template-columns: 1fr;
  }
}
</style>
