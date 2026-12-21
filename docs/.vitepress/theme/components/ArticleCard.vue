<script setup lang="ts">
defineProps<{
  tag: string
  title: string
  summary: string
  href: string
  meta?: string
}>()
</script>

<template>
  <a :href="href" class="ac-card surface-pearl ic-sheen">
    <div class="ac-cover">
      <span class="ic-chip ic-chip-mist">{{ tag }}</span>
    </div>
    <div class="ac-body">
      <h3>{{ title }}</h3>
      <p>{{ summary }}</p>
      <div class="ac-foot">
        <span>{{ meta || '深度指南' }}</span>
        <span class="ac-arrow">阅读 →</span>
      </div>
    </div>
  </a>
</template>

<style scoped>
.ac-card {
  display: flex;
  flex-direction: column;
  text-decoration: none !important;
  overflow: hidden;
  border-radius: var(--ic-r-md);
}

.ac-cover {
  height: 112px;
  padding: 18px;
  display: flex;
  align-items: flex-end;
  background:
    radial-gradient(circle at 80% 24%, rgba(255, 255, 255, 0.9), transparent 50%),
    linear-gradient(135deg, var(--ic-mist-purple) 0%, var(--ic-crystal-blue) 100%);
}

.ac-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.ac-body h3 {
  margin: 0 !important;
  font-size: 16.5px !important;
  line-height: 1.45 !important;
  color: var(--ic-ink) !important;
}

.ac-body p {
  margin: 0 !important;
  font-size: 13.5px !important;
  line-height: 1.65 !important;
  color: var(--ic-ink-soft) !important;
}

.ac-foot {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  color: var(--ic-muted);
}

.ac-arrow {
  color: var(--ic-aurora-deep);
  font-weight: 700;
}
</style>
