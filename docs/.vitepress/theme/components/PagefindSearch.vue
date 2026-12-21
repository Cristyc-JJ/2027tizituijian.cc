<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

interface PagefindResult {
  id: string
  data: () => Promise<{
    url: string
    meta: { title?: string }
    excerpt: string
  }>
}

interface SearchHit {
  id: string
  url: string
  title: string
  excerpt: string
}

const props = withDefaults(
  defineProps<{
    placeholder?: string
    compact?: boolean
  }>(),
  {
    placeholder: '搜索品牌、套餐、客户端、AI工具或使用问题…',
    compact: false,
  }
)

const query = ref('')
const results = ref<SearchHit[]>([])
const loading = ref(false)
const open = ref(false)
const hint = ref('')
const wrapRef = ref<HTMLElement | null>(null)

let pagefind: {
  init?: () => Promise<void>
  search: (q: string) => Promise<{ results: PagefindResult[] }>
} | null = null
let timer: ReturnType<typeof setTimeout> | null = null

async function loadPagefind() {
  if (pagefind) return pagefind
  try {
    const pfPath = '/pagefind/pagefind.js'
    const mod = await import(/* @vite-ignore */ pfPath)
    pagefind = mod
    if (typeof mod.init === 'function') {
      await mod.init()
    }
    return pagefind
  } catch {
    hint.value = '搜索索引在静态构建后生效（dev 模式可使用导航浏览）。'
    return null
  }
}

async function doSearch(q: string) {
  const trimmed = q.trim()
  if (!trimmed) {
    results.value = []
    hint.value = ''
    return
  }
  loading.value = true
  hint.value = ''
  const pf = await loadPagefind()
  if (!pf) {
    loading.value = false
    return
  }
  try {
    const res = await pf.search(trimmed)
    const slice = res.results.slice(0, 8)
    const items = await Promise.all(
      slice.map(async (r) => {
        const d = await r.data()
        return {
          id: r.id,
          url: d.url,
          title: d.meta?.title || d.url,
          excerpt: d.excerpt || '',
        }
      })
    )
    results.value = items
    if (items.length === 0) {
      hint.value = `未找到与「${trimmed}」相关的内容，试试“边缘节点”“年付”“Clash Verge”或“AI工具”。`
    }
  } catch {
    hint.value = '搜索暂不可用，请稍后重试。'
  } finally {
    loading.value = false
  }
}

function onInput() {
  open.value = true
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    doSearch(query.value)
  }, 180)
}

function onFocus() {
  if (query.value.trim() || hint.value) {
    open.value = true
  }
}

function clearQuery() {
  query.value = ''
  results.value = []
  hint.value = ''
  open.value = false
}

function handleClickOutside(e: MouseEvent) {
  if (wrapRef.value && !wrapRef.value.contains(e.target as Node)) {
    open.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div ref="wrapRef" class="ice-search-wrap" :class="{ compact: props.compact }">
    <div class="ice-search-bar">
      <svg class="ice-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" stroke-linecap="round" />
      </svg>
      <input
        v-model="query"
        type="search"
        :placeholder="props.placeholder"
        aria-label="全站搜索"
        @input="onInput"
        @focus="onFocus"
      />
      <button v-if="query" type="button" class="ice-search-clear" aria-label="清空搜索" @click="clearQuery">×</button>
    </div>

    <div v-if="open && (loading || results.length > 0 || hint)" class="ice-search-panel">
      <div v-if="loading" class="ice-search-status">正在检索全站索引…</div>
      <div v-else-if="hint" class="ice-search-status">{{ hint }}</div>
      <ul v-else class="ice-search-list">
        <li v-for="hit in results" :key="hit.id">
          <a :href="hit.url" class="ice-search-hit" @click="open = false">
            <span class="ice-hit-title">{{ hit.title }}</span>
            <span class="ice-hit-url">{{ hit.url }}</span>
            <span class="ice-hit-excerpt" v-html="hit.excerpt" />
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.ice-search-wrap {
  position: relative;
  width: 100%;
  max-width: 680px;
  margin: 0 auto;
}

.ice-search-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 18px 12px 20px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(22px) saturate(160%);
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  box-shadow:
    0 18px 46px rgba(18, 62, 114, 0.085),
    inset 0 1px 0 rgba(255, 255, 255, 1);
  transition: box-shadow 0.22s ease, transform 0.22s ease;
}

.ice-search-bar:focus-within {
  box-shadow:
    0 22px 54px rgba(31, 130, 235, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 1);
  transform: translateY(-1px);
}

.ice-search-icon {
  width: 20px;
  height: 20px;
  min-width: 20px;
  color: var(--ice-brand);
}

.ice-search-bar input {
  flex: 1;
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-size: 15.5px;
  color: var(--ice-text);
  font-family: inherit;
}

.ice-search-bar input::placeholder {
  color: #8293a8;
}

.ice-search-bar input::-webkit-search-cancel-button,
.ice-search-bar input::-webkit-search-decoration {
  -webkit-appearance: none;
  appearance: none;
  display: none;
}

.ice-search-clear {
  border: none;
  background: rgba(31, 130, 235, 0.1);
  color: var(--ice-brand);
  width: 26px;
  height: 26px;
  border-radius: 999px;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
}

.ice-search-panel {
  position: absolute;
  top: calc(100% + 12px);
  left: 0;
  right: 0;
  z-index: 60;
  max-height: 440px;
  overflow-y: auto;
  padding: 12px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(28px) saturate(160%);
  -webkit-backdrop-filter: blur(28px) saturate(160%);
  box-shadow: 0 26px 68px rgba(14, 52, 100, 0.14);
  text-align: left;
}

.ice-search-status {
  padding: 14px 16px;
  font-size: 14px;
  color: var(--ice-text-soft);
}

.ice-search-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ice-search-hit {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
  border-radius: 16px;
  text-decoration: none;
  transition: background-color 0.18s ease;
}

.ice-search-hit:hover {
  background: #f0f6fe;
  text-decoration: none;
}

.ice-hit-title {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--ice-brand-deep);
}

.ice-hit-url {
  font-size: 11.5px;
  color: var(--ice-brand);
}

.ice-hit-excerpt {
  font-size: 13px;
  line-height: 1.55;
  color: var(--ice-text-soft);
}

.ice-hit-excerpt :deep(mark) {
  background: rgba(31, 130, 235, 0.14);
  color: var(--ice-brand-deep);
  padding: 0 3px;
  border-radius: 4px;
}
</style>
