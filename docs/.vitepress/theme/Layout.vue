<script setup lang="ts">
import { onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { featuredBrand } from '../data/brands'
import FloatingTOC from './components/FloatingTOC.vue'
import EdgeNovaAside from './components/EdgeNovaAside.vue'

const edgeNovaPool = featuredBrand.registerUrls?.length
  ? featuredBrand.registerUrls
  : [featuredBrand.registerUrl]

function randomizeEdgeNovaLink(event: Event) {
  const target = event.target as HTMLElement | null
  const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null
  if (!anchor) return
  if (edgeNovaPool.includes(anchor.href)) {
    const nextUrl = edgeNovaPool[Math.floor(Math.random() * edgeNovaPool.length)]
    anchor.href = nextUrl
  }
}

const { Layout } = DefaultTheme
const route = useRoute()

let observer: IntersectionObserver | null = null

function setupReveal() {
  if (typeof window === 'undefined') return
  if (observer) observer.disconnect()

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const els = document.querySelectorAll('.ic-reveal')
  if (reduced || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'))
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  )

  els.forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) {
      el.classList.add('is-visible')
    } else {
      observer?.observe(el)
    }
  })
}

onMounted(() => {
  setTimeout(setupReveal, 60)
  document.addEventListener('click', randomizeEdgeNovaLink, true)
  document.addEventListener('auxclick', randomizeEdgeNovaLink, true)
  document.addEventListener('contextmenu', randomizeEdgeNovaLink, true)
})

onUnmounted(() => {
  observer?.disconnect()
  document.removeEventListener('click', randomizeEdgeNovaLink, true)
  document.removeEventListener('auxclick', randomizeEdgeNovaLink, true)
  document.removeEventListener('contextmenu', randomizeEdgeNovaLink, true)
})

watch(
  () => route.path,
  () => {
    setTimeout(setupReveal, 120)
  }
)
</script>

<template>
  <Layout>
    <template #aside-outline-after>
      <EdgeNovaAside />
    </template>
    <template #doc-bottom>
      <FloatingTOC />
    </template>
  </Layout>
</template>
