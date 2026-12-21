<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vitepress'

interface TocHeading {
  id: string
  text: string
  level: number
}

const route = useRoute()
const open = ref(false)
const headings = ref<TocHeading[]>([])

function collectHeadings() {
  if (typeof document === 'undefined') return
  const nodes = Array.from(document.querySelectorAll('.vp-doc h2, .vp-doc h3'))
  headings.value = nodes
    .filter((el) => el.id)
    .map((el) => ({
      id: el.id,
      text: (el.textContent || '').replace(/[\u200B#]/g, '').trim(),
      level: el.tagName === 'H3' ? 3 : 2,
    }))
}

function goTo(id: string) {
  open.value = false
  const target = document.getElementById(id)
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function handleEsc(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}

onMounted(() => {
  setTimeout(collectHeadings, 120)
  document.addEventListener('keydown', handleEsc)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleEsc)
})

watch(
  () => route.path,
  () => {
    open.value = false
    setTimeout(collectHeadings, 160)
  }
)
</script>

<template>
  <div v-if="headings.length > 0" class="ftoc-wrap">
    <transition name="ftoc-pop">
      <nav v-if="open" class="ftoc-sheet surface-crystal" aria-label="移动端文章目录">
        <div class="ftoc-head">
          <strong>本页目录</strong>
          <button type="button" class="ftoc-close" aria-label="关闭目录" @click="open = false">×</button>
        </div>
        <ul>
          <li v-for="h in headings" :key="h.id" :class="{ sub: h.level === 3 }">
            <button type="button" @click="goTo(h.id)">{{ h.text }}</button>
          </li>
        </ul>
      </nav>
    </transition>

    <button type="button" class="ftoc-fab surface-jelly" @click="open = !open">
      <span>目录</span>
    </button>
  </div>
</template>

<style scoped>
.ftoc-wrap {
  display: none;
}

@media (max-width: 959px) {
  .ftoc-wrap {
    display: block;
    position: fixed;
    right: 18px;
    bottom: 22px;
    z-index: 55;
  }
}

.ftoc-fab {
  border: none;
  padding: 11px 20px;
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
}

.ftoc-sheet {
  position: absolute;
  right: 0;
  bottom: 54px;
  width: min(290px, calc(100vw - 36px));
  max-height: 55vh;
  overflow-y: auto;
  padding: 16px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.94);
}

.ftoc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  color: var(--ic-ink);
  font-size: 14px;
}

.ftoc-close {
  border: none;
  width: 26px;
  height: 26px;
  border-radius: 999px;
  background: var(--ic-bg-glacier);
  color: var(--ic-ink);
  font-size: 16px;
  cursor: pointer;
}

.ftoc-sheet ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ftoc-sheet li button {
  width: 100%;
  text-align: left;
  border: none;
  background: transparent;
  padding: 7px 10px;
  border-radius: 12px;
  font-size: 13px;
  color: var(--ic-ink-soft);
  cursor: pointer;
  font-family: inherit;
}

.ftoc-sheet li.sub button {
  padding-left: 22px;
  font-size: 12.5px;
  color: var(--ic-muted);
}

.ftoc-sheet li button:hover {
  background: var(--ic-bg-glacier);
  color: var(--ic-aurora-deep);
}

.ftoc-pop-enter-active,
.ftoc-pop-leave-active {
  transition: opacity 200ms var(--ic-ease), transform 200ms var(--ic-ease);
}

.ftoc-pop-enter-from,
.ftoc-pop-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.96);
}
</style>
