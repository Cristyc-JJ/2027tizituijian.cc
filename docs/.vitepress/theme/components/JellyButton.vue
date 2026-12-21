<script setup lang="ts">
withDefaults(
  defineProps<{
    href?: string
    variant?: 'primary' | 'soft'
    external?: boolean
    sponsored?: boolean
  }>(),
  {
    variant: 'primary',
    external: false,
    sponsored: false,
  }
)
</script>

<template>
  <a
    v-if="href"
    :href="href"
    class="ic-btn"
    :class="variant === 'primary' ? 'surface-jelly' : 'surface-jelly-soft'"
    :target="external ? '_blank' : undefined"
    :rel="external ? (sponsored ? 'nofollow sponsored noopener noreferrer' : 'nofollow noopener noreferrer') : undefined"
  >
    <span class="ic-btn-inner"><slot /></span>
  </a>
  <button
    v-else
    type="button"
    class="ic-btn"
    :class="variant === 'primary' ? 'surface-jelly' : 'surface-jelly-soft'"
  >
    <span class="ic-btn-inner"><slot /></span>
  </button>
</template>

<style scoped>
.ic-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 13px 28px;
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  text-decoration: none !important;
  border: none;
  cursor: pointer;
  white-space: nowrap;
  font-family: inherit;
}

.ic-btn-inner {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

@media (max-width: 480px) {
  .ic-btn {
    padding: 12px 22px;
    font-size: 14px;
  }
}
</style>
