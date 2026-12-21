<script setup lang="ts">
import { ref, computed } from 'vue'
import { aiTools, aiCategories } from '../../data/ai-tools'
import AIToolCard from './AIToolCard.vue'

const activeCategory = ref<string>('全部')
const searchText = ref('')

const filtered = computed(() => {
  const q = searchText.value.trim().toLowerCase()
  return aiTools.filter((item) => {
    const catOk = activeCategory.value === '全部' || item.category === activeCategory.value
    if (!catOk) return false
    if (!q) return true
    return (
      item.name.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.scenario.toLowerCase().includes(q) ||
      item.networkTip.toLowerCase().includes(q)
    )
  })
})
</script>

<template>
  <section class="ai-dir">
    <div class="ai-toolbar surface-crystal">
      <input
        v-model="searchText"
        type="search"
        class="ai-search"
        placeholder="筛选 AI 工具：ChatGPT、Claude Code、Cursor、Sora、Midjourney..."
        aria-label="筛选 AI 工具"
      />
      <div class="ai-tabs">
        <button
          v-for="cat in aiCategories"
          :key="cat"
          type="button"
          class="ai-tab"
          :class="{ active: activeCategory === cat }"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <div class="ai-count">
      共显示 <strong>{{ filtered.length }}</strong> 款 AI 工具 · 图标整理自站长自有资产 <code>jctj.cc/ai/</code>（核验日期：2026-12-21）
    </div>

    <div class="ai-grid">
      <AIToolCard v-for="tool in filtered" :key="tool.id" :tool="tool" />
    </div>
  </section>
</template>

<style scoped>
.ai-dir {
  margin: 24px 0 36px;
}

.ai-toolbar {
  padding: 20px;
  border-radius: var(--ic-r-lg);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ai-search {
  width: 100%;
  border: none;
  outline: none;
  padding: 13px 18px;
  border-radius: var(--ic-r-pill);
  background: var(--ic-pearl);
  font-size: 14.5px;
  color: var(--ic-ink);
  box-shadow: var(--ic-sh-pearl-sm);
  font-family: inherit;
}

.ai-search::-webkit-search-cancel-button {
  -webkit-appearance: none;
  display: none;
}

.ai-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ai-tab {
  border: none;
  padding: 7px 14px;
  border-radius: var(--ic-r-pill);
  background: var(--ic-pearl);
  color: var(--ic-ink-soft);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: var(--ic-sh-pearl-sm);
  transition: all 180ms var(--ic-ease);
  font-family: inherit;
}

.ai-tab.active,
.ai-tab:hover {
  background: linear-gradient(160deg, #9bb8f5 0%, var(--ic-aurora) 60%, var(--ic-aurora-deep) 100%);
  color: #ffffff;
  box-shadow: var(--ic-sh-jelly);
}

.ai-count {
  margin: 16px 4px 18px;
  font-size: 13.5px;
  color: var(--ic-muted);
}

.ai-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(265px, 1fr));
  gap: 18px;
}
</style>
