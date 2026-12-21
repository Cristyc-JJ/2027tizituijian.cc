<script setup lang="ts">
withDefaults(
  defineProps<{
    surface?: 'crystal' | 'pearl' | 'aurora'
    sheen?: boolean
    padding?: string
  }>(),
  {
    surface: 'pearl',
    sheen: true,
    padding: '24px',
  }
)

function onMove(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  el.style.setProperty('--my', `${e.clientY - rect.top}px`)
}
</script>

<template>
  <div
    class="ic-card"
    :class="[`surface-${surface}`, sheen ? 'ic-sheen' : '']"
    :style="{ padding }"
    @mousemove="sheen ? onMove($event) : undefined"
  >
    <slot />
  </div>
</template>

<style scoped>
.ic-card {
  width: 100%;
}
</style>
