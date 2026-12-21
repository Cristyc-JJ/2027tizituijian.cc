<script setup lang="ts">
import type { AiToolItem } from '../../data/ai-tools'

defineProps<{ tool: AiToolItem }>()
</script>

<template>
  <article class="atc-card surface-pearl ic-sheen">
    <div class="atc-head">
      <div class="ic-logo-well">
        <img :src="tool.logo" :alt="tool.name + ' Logo'" loading="lazy" />
      </div>
      <div class="atc-meta">
        <h3>{{ tool.name }}</h3>
        <span class="ic-chip ic-chip-mist">{{ tool.category }}</span>
      </div>
    </div>
    <p class="atc-desc">{{ tool.summary }}</p>
    <div class="atc-tip">
      <span>网络要点</span>
      <p>{{ tool.networkTip }}</p>
    </div>
    <div class="atc-foot">
      <span class="atc-date">核验 {{ tool.verifiedAt }}</span>
      <a
        v-if="tool.officialUrl"
        :href="tool.officialUrl"
        target="_blank"
        rel="nofollow noopener noreferrer"
        class="atc-link"
      >
        官方网站 ↗
      </a>
      <span v-else class="ic-chip ic-chip-muted">待核验</span>
    </div>
  </article>
</template>

<style scoped>
.atc-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
}

.atc-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.atc-meta h3 {
  margin: 0 0 6px !important;
  font-size: 15.5px !important;
  color: var(--ic-ink) !important;
}

.atc-desc {
  margin: 0 !important;
  font-size: 13.5px !important;
  line-height: 1.62 !important;
  color: var(--ic-ink-soft) !important;
}

.atc-tip {
  padding: 10px 12px;
  border-radius: 14px;
  background: var(--ic-bg-glacier);
}

.atc-tip span {
  font-size: 11px;
  font-weight: 700;
  color: var(--ic-aurora-deep);
}

.atc-tip p {
  margin: 2px 0 0 !important;
  font-size: 12.5px !important;
  line-height: 1.5 !important;
  color: var(--ic-ink-soft) !important;
}

.atc-foot {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.atc-date {
  font-size: 12px;
  color: var(--ic-muted);
}

.atc-link {
  font-size: 13px;
  font-weight: 600;
  color: var(--ic-aurora-deep) !important;
  text-decoration: none !important;
}
</style>
