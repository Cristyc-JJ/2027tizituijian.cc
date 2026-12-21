<script setup lang="ts">
import { ref, computed } from 'vue'
import { clientsList, deprecatedNotice } from '../../data/clients'
import ClientCard from './ClientCard.vue'

type PlatformKey = 'all' | 'windows' | 'macos' | 'android' | 'ios' | 'linux'

const activePlatform = ref<PlatformKey>('all')

const tabs: { key: PlatformKey; label: string }[] = [
  { key: 'all', label: '全部平台' },
  { key: 'windows', label: 'Windows' },
  { key: 'macos', label: 'macOS' },
  { key: 'android', label: 'Android' },
  { key: 'ios', label: 'iOS' },
  { key: 'linux', label: 'Linux' },
]

const filtered = computed(() => {
  if (activePlatform.value === 'all') return clientsList
  return clientsList.filter((c) => c.platforms[activePlatform.value as Exclude<PlatformKey, 'all'>])
})
</script>

<template>
  <section class="cl-dir">
    <div class="cl-tabs surface-crystal">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        class="cl-tab"
        :class="{ active: activePlatform === tab.key }"
        @click="activePlatform = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="cl-count">
      当前展示 <strong>{{ filtered.length }}</strong> 款客户端 · 已标注真实平台支持与维护状态（核验日期：2026-12-21）
    </div>

    <div class="cl-grid">
      <ClientCard v-for="item in filtered" :key="item.id" :client="item" />
    </div>

    <div class="cl-deprecated surface-aurora">
      <h3>{{ deprecatedNotice.title }}</h3>
      <div class="dep-grid">
        <div v-for="d in deprecatedNotice.items" :key="d.name" class="dep-item surface-pearl">
          <strong>{{ d.name }}</strong>
          <span class="ic-chip ic-chip-muted">{{ d.status }}</span>
          <p>{{ d.advice }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cl-dir {
  margin: 22px 0 36px;
}

.cl-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 14px;
  border-radius: var(--ic-r-md);
}

.cl-tab {
  border: none;
  padding: 8px 16px;
  border-radius: var(--ic-r-pill);
  background: var(--ic-pearl);
  color: var(--ic-ink-soft);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: var(--ic-sh-pearl-sm);
  transition: all 180ms var(--ic-ease);
  font-family: inherit;
}

.cl-tab.active,
.cl-tab:hover {
  background: linear-gradient(160deg, #9bb8f5 0%, var(--ic-aurora) 60%, var(--ic-aurora-deep) 100%);
  color: #ffffff;
  box-shadow: var(--ic-sh-jelly);
}

.cl-count {
  margin: 16px 4px 18px;
  font-size: 13.5px;
  color: var(--ic-muted);
}

.cl-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.cl-deprecated {
  margin-top: 32px;
  padding: 24px;
  border-radius: var(--ic-r-lg);
}

.cl-deprecated h3 {
  margin: 0 0 14px !important;
  font-size: 16.5px !important;
  color: var(--ic-ink) !important;
}

.dep-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 14px;
}

.dep-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
}

.dep-item p {
  margin: 0 !important;
  font-size: 13px !important;
  line-height: 1.6 !important;
  color: var(--ic-ink-soft) !important;
}
</style>
