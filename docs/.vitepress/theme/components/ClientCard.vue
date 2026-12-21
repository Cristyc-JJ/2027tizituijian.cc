<script setup lang="ts">
import type { ClientItem } from '../../data/clients'
import JellyButton from './JellyButton.vue'

const props = defineProps<{ client: ClientItem }>()

const platforms = [
  props.client.platforms.windows ? 'Windows' : '',
  props.client.platforms.macos ? 'macOS' : '',
  props.client.platforms.android ? 'Android' : '',
  props.client.platforms.ios ? 'iOS' : '',
  props.client.platforms.linux ? 'Linux' : '',
].filter(Boolean)
</script>

<template>
  <article class="cc-card surface-pearl ic-sheen">
    <div class="cc-head">
      <div class="ic-logo-well">
        <img v-if="client.logo" :src="client.logo" :alt="client.name + ' Logo'" loading="lazy" />
        <span v-else class="cc-pending">待补</span>
      </div>
      <div>
        <h3>{{ client.name }}</h3>
        <div class="cc-badges">
          <span class="ic-chip">{{ client.badge }}</span>
          <span class="ic-chip ic-chip-mist">{{ client.status }}</span>
        </div>
      </div>
    </div>

    <p class="cc-desc">{{ client.summary }}</p>

    <div class="cc-pfs">
      <span v-for="pf in platforms" :key="pf" class="pf-pill">{{ pf }}</span>
    </div>

    <div class="cc-meta">
      <div><span>内核</span><strong>{{ client.core }}</strong></div>
      <div><span>选包</span><strong>{{ client.downloadTip }}</strong></div>
    </div>

    <div class="cc-foot">
      <JellyButton :href="client.githubUrl || client.officialUrl" external variant="primary">
        {{ client.githubUrl ? 'GitHub 下载 ↗' : '官方入口 ↗' }}
      </JellyButton>
      <a href="/tutorials/" class="cc-tut">教程</a>
    </div>
  </article>
</template>

<style scoped>
.cc-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 22px;
}

.cc-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cc-head h3 {
  margin: 0 0 6px !important;
  font-size: 16px !important;
  color: var(--ic-ink) !important;
}

.cc-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cc-pending {
  font-size: 11px;
  color: var(--ic-muted);
  font-weight: 600;
}

.cc-desc {
  margin: 0 !important;
  font-size: 13.5px !important;
  line-height: 1.62 !important;
  color: var(--ic-ink-soft) !important;
}

.cc-pfs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.pf-pill {
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--ic-bg-glacier);
  color: var(--ic-ink);
  font-size: 11.5px;
  font-weight: 600;
}

.cc-meta {
  padding: 12px;
  border-radius: 16px;
  background: var(--ic-bg-soft);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.cc-meta > div {
  display: grid;
  grid-template-columns: 38px 1fr;
  gap: 8px;
  font-size: 12.5px;
  line-height: 1.5;
}

.cc-meta span {
  color: var(--ic-muted);
  font-weight: 600;
}

.cc-meta strong {
  color: var(--ic-ink-soft);
  font-weight: 500;
}

.cc-foot {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cc-foot :deep(.ic-btn) {
  padding: 8px 16px;
  font-size: 12.5px;
}

.cc-tut {
  font-size: 13px;
  font-weight: 600;
  color: var(--ic-aurora-deep) !important;
  text-decoration: none !important;
}
</style>
