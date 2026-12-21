<script setup lang="ts">
import type { BrandRecord } from '../../data/brands'
import JellyButton from './JellyButton.vue'

defineProps<{
  brand: BrandRecord
  compact?: boolean
}>()

function onMove(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  el.style.setProperty('--my', `${e.clientY - rect.top}px`)
}
</script>

<template>
  <article
    class="bc-card ic-sheen"
    :class="[
      brand.isFeatured ? 'surface-aurora bc-featured' : 'surface-pearl',
      compact ? 'bc-compact' : 'bc-horizontal',
    ]"
    @mousemove="onMove"
  >
    <div class="bc-main">
      <div class="bc-head">
        <div class="ic-logo-well bc-logo-well" :class="{ featured: brand.isFeatured }">
          <img :src="brand.logo" :alt="brand.name + ' 官方 Logo'" loading="lazy" />
        </div>
        <div class="bc-title-box">
          <div class="bc-name-row">
            <h3>{{ brand.name }}</h3>
            <span class="ic-chip" :class="brand.isFeatured ? 'ic-chip-promo' : 'ic-chip-mist'">
              {{ brand.tier }} 级
            </span>
            <span v-if="brand.isFeatured" class="ic-chip">商业推广主推</span>
          </div>
          <span class="bc-en">{{ brand.englishName }} · 核验 {{ brand.verifiedAt }}</span>
        </div>
      </div>

      <p class="bc-summary">{{ brand.summary }}</p>

      <div v-if="compact" class="bc-compact-price">
        {{ brand.isFeatured ? '最低约 5.9元/月（45GB 年付用券）· 月付 15元/月' : brand.startingPriceLabel }}
      </div>

      <div class="bc-foot">
        <JellyButton :href="`/brands/${brand.slug}/`" :variant="brand.isFeatured ? 'primary' : 'soft'">
          品牌档案详情
        </JellyButton>
        <a
          :href="brand.registerUrl"
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          class="bc-reg-link"
        >
          注册入口 ↗
        </a>
      </div>
    </div>

    <div v-if="!compact" class="bc-specs">
      <div class="bc-spec">
        <span>线路资料</span>
        <strong>{{ brand.lineInfo }}</strong>
      </div>
      <div class="bc-spec">
        <span>起步 / 重点套餐</span>
        <strong>{{ brand.startingPriceLabel }}</strong>
      </div>
      <div class="bc-spec">
        <span>设备与客户端</span>
        <strong>{{ brand.deviceLimit }}</strong>
      </div>
      <div class="bc-spec">
        <span>适用人群</span>
        <strong>{{ brand.bestFor }}</strong>
      </div>
    </div>
  </article>
</template>

<style scoped>
.bc-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  border-radius: var(--ic-r-lg);
}

.bc-main {
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
}

.bc-horizontal {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 24px;
  align-items: center;
  width: 100%;
}

.bc-featured {
  padding: clamp(24px, 3vw, 32px);
}

.bc-compact {
  padding: 20px;
  gap: 12px;
}

@media (max-width: 820px) {
  .bc-horizontal {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

.bc-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.bc-logo-well {
  width: 52px;
  height: 52px;
  min-width: 52px;
  border-radius: 18px;
  padding: 6px;
}

.bc-logo-well.featured {
  box-shadow: var(--ic-sh-aurora);
}

.bc-title-box {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bc-name-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.bc-name-row h3 {
  margin: 0 !important;
  font-size: 18px !important;
  font-weight: 800 !important;
  color: var(--ic-ink) !important;
}

.bc-en {
  font-size: 12px;
  color: var(--ic-muted);
}

.bc-summary {
  margin: 0 !important;
  font-size: 14px !important;
  line-height: 1.72 !important;
  color: var(--ic-ink-soft) !important;
}

.bc-specs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

@media (max-width: 520px) {
  .bc-specs {
    grid-template-columns: 1fr;
  }
}

.bc-spec {
  padding: 12px 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.72);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bc-spec span {
  font-size: 11.5px;
  color: var(--ic-muted);
  font-weight: 600;
}

.bc-spec strong {
  font-size: 13px;
  line-height: 1.5;
  color: var(--ic-ink);
  font-weight: 600;
}

.bc-compact-price {
  padding: 10px 14px;
  border-radius: 14px;
  background: rgba(240, 245, 252, 0.85);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ic-aurora-deep);
}

.bc-foot {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.bc-foot :deep(.ic-btn) {
  padding: 9px 18px;
  font-size: 13px;
}

.bc-reg-link {
  font-size: 13px;
  font-weight: 600;
  color: var(--ic-aurora-deep) !important;
  text-decoration: none !important;
}
</style>
