<script setup lang="ts">
import { ref, computed } from 'vue'
import { faqList, faqCategories } from '../../data/faq'

const activeCat = ref<string>('全部')
const search = ref('')
const openIds = ref<Set<string>>(new Set(['f01', 'f19', 'f20']))

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return faqList.filter((item) => {
    const okCat = activeCat.value === '全部' || item.category === activeCat.value
    if (!okCat) return false
    if (!q) return true
    return item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
  })
})

function toggle(id: string) {
  const next = new Set(openIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  openIds.value = next
}
</script>

<template>
  <section class="faq-exp">
    <div class="faq-bar surface-crystal">
      <input
        v-model="search"
        type="search"
        class="faq-input"
        placeholder="搜索 102 个常见问题：倍率、5.9元折算、TUN 模式、Claude 风控..."
        aria-label="搜索 FAQ"
      />
      <div class="faq-cats">
        <button
          v-for="cat in faqCategories"
          :key="cat"
          type="button"
          class="faq-cat-btn"
          :class="{ active: activeCat === cat }"
          @click="activeCat = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <div class="faq-stats">共收录 <strong>{{ faqList.length }}</strong> 个真实搜索意图问题，当前显示 <strong>{{ filtered.length }}</strong> 条。</div>

    <div class="faq-items">
      <article v-for="item in filtered" :key="item.id" class="faq-card surface-pearl" :class="{ open: openIds.has(item.id) }">
        <button type="button" class="faq-trigger" @click="toggle(item.id)">
          <span class="faq-q">
            <span class="ic-chip ic-chip-mist">{{ item.category }}</span>
            <span>{{ item.q }}</span>
          </span>
          <span class="faq-icon">{{ openIds.has(item.id) ? '−' : '+' }}</span>
        </button>
        <div v-show="openIds.has(item.id)" class="faq-body">
          <p>{{ item.a }}</p>
          <a v-if="item.link" :href="item.link" class="faq-more">查看相关专题 →</a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.faq-exp {
  margin: 22px 0 36px;
}

.faq-bar {
  padding: 20px;
  border-radius: var(--ic-r-lg);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq-input {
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

.faq-input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  display: none;
}

.faq-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.faq-cat-btn {
  border: none;
  padding: 7px 14px;
  border-radius: var(--ic-r-pill);
  background: var(--ic-pearl);
  color: var(--ic-ink-soft);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: var(--ic-sh-pearl-sm);
  font-family: inherit;
}

.faq-cat-btn.active,
.faq-cat-btn:hover {
  background: linear-gradient(160deg, #9bb8f5 0%, var(--ic-aurora) 60%, var(--ic-aurora-deep) 100%);
  color: #fff;
  box-shadow: var(--ic-sh-jelly);
}

.faq-stats {
  margin: 16px 4px;
  font-size: 13.5px;
  color: var(--ic-muted);
}

.faq-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq-card {
  border-radius: 22px;
  overflow: hidden;
}

.faq-trigger {
  width: 100%;
  border: none;
  background: transparent;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
}

.faq-q {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 700;
  color: var(--ic-ink);
}

.faq-icon {
  width: 28px;
  height: 28px;
  min-width: 28px;
  border-radius: 999px;
  background: var(--ic-bg-glacier);
  color: var(--ic-aurora-deep);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
}

.faq-body {
  padding: 0 20px 18px;
}

.faq-body p {
  margin: 0 0 8px !important;
  font-size: 14px !important;
  line-height: 1.75 !important;
  color: var(--ic-ink-soft) !important;
}

.faq-more {
  font-size: 13px;
  font-weight: 600;
  color: var(--ic-aurora-deep) !important;
  text-decoration: none !important;
}
</style>
