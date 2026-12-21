<script setup lang="ts">
import { computed } from 'vue'
import { brands } from '../../data/brands'
import JellyButton from './JellyButton.vue'

const props = defineProps<{ slug: string }>()

const brand = computed(() => brands.find((b) => b.slug === props.slug) || brands[0])
</script>

<template>
  <article class="bp-wrap">
    <div class="bp-hero" :class="brand.isFeatured ? 'surface-aurora' : 'surface-crystal'">
      <div class="bp-head-row">
        <div class="ic-logo-well bp-logo">
          <img :src="brand.logo" :alt="brand.name + ' 官方 Logo'" />
        </div>
        <div class="bp-tags">
          <span class="ic-chip">{{ brand.tier }} 级档案</span>
          <span v-if="brand.isFeatured" class="ic-chip ic-chip-promo">唯一商业推广主推</span>
          <span v-else class="ic-chip ic-chip-mist">独立对比品牌</span>
          <span class="ic-chip ic-chip-muted">最后核验 {{ brand.verifiedAt }}</span>
        </div>
      </div>

      <p class="bp-summary">{{ brand.summary }}</p>

      <div class="bp-cta-row">
        <JellyButton :href="brand.registerUrl" external sponsored variant="primary">
          前往 {{ brand.name }} 注册 / 结算页 ↗
        </JellyButton>
        <JellyButton href="/pricing/" variant="soft">对比全部套餐成本</JellyButton>
      </div>

      <p v-if="brand.disclosure" class="bp-disclosure">
        {{ brand.disclosure }}；优惠券、库存与最终价格以官方结算页面实时显示为准。
      </p>
    </div>

    <div class="bp-section">
      <h2>品牌基础档案</h2>
      <dl class="bp-grid">
        <div class="surface-pearl"><dt>中文名称</dt><dd>{{ brand.name }}</dd></div>
        <div class="surface-pearl"><dt>英文名称</dt><dd>{{ brand.englishName }}</dd></div>
        <div class="surface-pearl"><dt>起步参考</dt><dd>{{ brand.startingPriceLabel }}</dd></div>
        <div class="surface-pearl"><dt>参考优惠码</dt><dd>{{ brand.promoCode }}</dd></div>
        <div class="surface-pearl"><dt>协议支持</dt><dd>{{ brand.protocols }}</dd></div>
        <div class="surface-pearl"><dt>线路资料</dt><dd>{{ brand.lineInfo }}</dd></div>
        <div class="surface-pearl"><dt>节点地区</dt><dd>{{ brand.nodeRegions }}</dd></div>
        <div class="surface-pearl"><dt>设备限制</dt><dd>{{ brand.deviceLimit }}</dd></div>
        <div class="surface-pearl"><dt>客户端支持</dt><dd>{{ brand.clients }}</dd></div>
        <div class="surface-pearl"><dt>适用用户</dt><dd>{{ brand.bestFor }}</dd></div>
        <div class="surface-pearl"><dt>信息来源</dt><dd>{{ brand.sourceNote }}</dd></div>
      </dl>
    </div>

    <div class="bp-section">
      <h2>套餐与价格明细（公开资料）</h2>
      <div class="bp-plans">
        <div
          v-for="plan in brand.plans"
          :key="plan.name"
          class="bp-plan-card"
          :class="plan.highlighted ? 'surface-crystal' : 'surface-pearl'"
        >
          <div class="bp-plan-top">
            <strong>{{ plan.name }}</strong>
            <span v-if="plan.highlighted" class="ic-chip ic-chip-promo">重点展示</span>
          </div>
          <div class="bp-plan-price">{{ plan.price }}</div>
          <div v-if="plan.monthlyRef" class="bp-plan-ref">{{ plan.monthlyRef }}</div>
          <ul class="bp-plan-meta">
            <li>流量：{{ plan.traffic }}</li>
            <li>周期：{{ plan.cycle }}</li>
            <li>倍率：{{ plan.multiplier || '待核验' }}</li>
          </ul>
          <p v-if="plan.note" class="bp-plan-note">{{ plan.note }}</p>
        </div>
      </div>
    </div>

    <div class="bp-dual">
      <div class="bp-box surface-pearl">
        <h3>主要优势</h3>
        <ul>
          <li v-for="p in brand.pros" :key="p">{{ p }}</li>
        </ul>
      </div>
      <div class="bp-box surface-aurora">
        <h3>局限与注意事项</h3>
        <ul>
          <li v-for="c in brand.cons" :key="c">{{ c }}</li>
        </ul>
      </div>
    </div>

    <div class="bp-log surface-crystal">
      <h3>2026 年度变化与核验记录</h3>
      <p>{{ brand.annualChangeLog2026 }}</p>
    </div>
  </article>
</template>

<style scoped>
.bp-wrap {
  display: flex;
  flex-direction: column;
  gap: 28px;
  margin-top: 12px;
}

.bp-hero {
  padding: clamp(24px, 3vw, 34px);
  border-radius: var(--ic-r-xl);
}

.bp-head-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.bp-logo {
  width: 58px;
  height: 58px;
  min-width: 58px;
  border-radius: 18px;
}

.bp-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.bp-summary {
  margin: 0 0 20px !important;
  font-size: 15.5px !important;
  line-height: 1.8 !important;
  color: var(--ic-ink) !important;
}

.bp-cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.bp-disclosure {
  margin: 14px 0 0 !important;
  font-size: 12.5px !important;
  color: var(--ic-muted) !important;
}

.bp-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 12px;
  margin: 0;
}

.bp-grid > div {
  padding: 16px 18px;
  border-radius: 20px;
}

.bp-grid dt {
  font-size: 12px;
  font-weight: 700;
  color: var(--ic-aurora-deep);
  margin-bottom: 4px;
}

.bp-grid dd {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--ic-ink-soft);
}

.bp-plans {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

.bp-plan-card {
  padding: 22px;
  border-radius: var(--ic-r-md);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.bp-plan-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--ic-ink);
}

.bp-plan-price {
  font-size: 20px;
  font-weight: 800;
  color: var(--ic-aurora-deep);
}

.bp-plan-ref {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ic-ink-soft);
}

.bp-plan-meta {
  margin: 6px 0 0 !important;
  padding-left: 18px !important;
  font-size: 13.5px;
  color: var(--ic-ink-soft);
}

.bp-plan-note {
  margin: 8px 0 0 !important;
  font-size: 12.5px !important;
  line-height: 1.6 !important;
  color: var(--ic-muted) !important;
}

.bp-dual {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

.bp-box {
  padding: 22px;
  border-radius: var(--ic-r-md);
}

.bp-box h3 {
  margin: 0 0 10px !important;
  font-size: 16px !important;
  color: var(--ic-ink) !important;
}

.bp-box ul {
  margin: 0 !important;
  padding-left: 18px !important;
  font-size: 14px;
  line-height: 1.75;
}

.bp-log {
  padding: 22px 24px;
  border-radius: var(--ic-r-md);
}

.bp-log h3 {
  margin: 0 0 8px !important;
  font-size: 16px !important;
  color: var(--ic-ink) !important;
}

.bp-log p {
  margin: 0 !important;
  font-size: 14px !important;
  line-height: 1.75 !important;
}
</style>
