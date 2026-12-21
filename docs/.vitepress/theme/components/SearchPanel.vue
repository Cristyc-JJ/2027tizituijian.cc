<script setup lang="ts">
import PagefindSearch from './PagefindSearch.vue'

withDefaults(
  defineProps<{
    placeholder?: string
  }>(),
  {
    placeholder: '搜索品牌、套餐、客户端、AI工具或使用问题…',
  }
)
</script>

<template>
  <div class="ic-search-panel">
    <PagefindSearch :placeholder="placeholder" />
  </div>
</template>

<style scoped>
.ic-search-panel {
  position: relative;
  z-index: 40;
  width: 100%;
  max-width: 660px;
  margin: 0 auto;
}

.ic-search-panel :deep(.ice-search-bar) {
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(24px) saturate(160%);
  -webkit-backdrop-filter: blur(24px) saturate(160%);
  padding: 13px 20px 13px 22px;
  box-shadow:
    0 20px 52px rgba(48, 76, 138, 0.09),
    0 4px 12px rgba(24, 36, 60, 0.03),
    inset 0 1.5px 0 rgba(255, 255, 255, 1);
}

.ic-search-panel :deep(.ice-search-icon) {
  color: var(--ic-aurora-deep);
}

.ic-search-panel :deep(.ice-search-clear) {
  background: rgba(221, 235, 255, 0.72);
  color: var(--ic-aurora-deep);
}

.ic-search-panel :deep(.ice-search-panel) {
  background: rgba(255, 255, 255, 0.99);
  box-shadow: var(--ic-sh-crystal);
  border-radius: 26px;
  z-index: 80;
}

.ic-search-panel :deep(.ice-search-hit:hover) {
  background: var(--ic-bg-glacier);
}
</style>
