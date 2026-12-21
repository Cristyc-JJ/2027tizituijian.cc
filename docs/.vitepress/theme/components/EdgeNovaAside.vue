<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { featuredBrand } from '../../data/brands'
import JellyButton from './JellyButton.vue'

const dismissed = ref(false)
const mounted = ref(false)

onMounted(() => {
  mounted.value = true
  try {
    if (sessionStorage.getItem('ic_edge_bar_closed') === '1') {
      dismissed.value = true
    }
  } catch {
    // ignore storage errors
  }
})

function closeBar() {
  dismissed.value = true
  try {
    sessionStorage.setItem('ic_edge_bar_closed', '1')
  } catch {
    // ignore
  }
}
</script>

<template>
  <!-- Desktop Sticky Aside Card (rendered in doc aside slot right below TOC) -->
  <aside class="ena-desktop surface-aurora" aria-label="本站重点推荐：边缘节点 EdgeNova">
    <div class="ena-head">
      <div class="ic-logo-well ena-logo">
        <img :src="featuredBrand.logo" alt="边缘节点 EdgeNova 官方 Logo" />
      </div>
      <div class="ena-title">
        <span class="ic-chip ic-chip-promo">本站重点推荐</span>
        <strong>边缘节点 EdgeNova</strong>
      </div>
    </div>

    <p class="ena-desc">
      全线 IPLC 专线，具体节点数量、设备政策和支持情况以官方当前资料为准。
    </p>

    <div class="ena-plans">
      <div class="ena-plan surface-crystal">
        <span class="ena-plan-name">年付优惠套餐（45GB/月）</span>
        <strong class="ena-plan-price">折算约 5.9元/月</strong>
        <span class="ena-plan-note">用券折算参考价，非实际月付</span>
      </div>
      <div class="ena-plan surface-pearl">
        <span class="ena-plan-name">限时体验月付</span>
        <strong class="ena-plan-price">15元/月</strong>
        <span class="ena-plan-note">实际月付价，新手试水</span>
      </div>
    </div>

    <div class="ena-actions">
      <JellyButton :href="featuredBrand.registerUrl" external sponsored variant="primary">
        前往官方注册 ↗
      </JellyButton>
      <a href="/brands/edgenova/" class="ena-link">查看完整品牌评测 →</a>
      <a href="/pricing/" class="ena-link">查看套餐详情 →</a>
    </div>

    <p class="ena-disc">含商业推广合作链接 · 价格以结算页为准</p>
  </aside>

  <!-- Mobile Dismissible Bottom Bar -->
  <div v-if="mounted && !dismissed" class="ena-mobile surface-crystal" role="complementary" aria-label="主推品牌快捷入口">
    <div class="em-left">
      <div class="ic-logo-well em-logo">
        <img :src="featuredBrand.logo" alt="边缘节点" />
      </div>
      <div class="em-info">
        <strong>边缘节点 · 推广</strong>
        <span>年付折算约5.9元/月 · 月付15元</span>
      </div>
    </div>
    <div class="em-right">
      <a
        :href="featuredBrand.registerUrl"
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        class="em-btn surface-jelly"
      >
        注册
      </a>
      <button type="button" class="em-close" aria-label="关闭推荐栏" @click="closeBar">×</button>
    </div>
  </div>
</template>

<style scoped>
.ena-desktop {
  margin-top: 18px;
  padding: 18px;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
}

.ena-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ena-logo {
  width: 42px;
  height: 42px;
  min-width: 42px;
  border-radius: 14px;
  padding: 5px;
}

.ena-title {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.ena-title strong {
  font-size: 14px;
  color: var(--ic-ink);
  line-height: 1.25;
}

.ena-desc {
  margin: 0;
  font-size: 12px;
  line-height: 1.55;
  color: var(--ic-ink-soft);
}

.ena-plans {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ena-plan {
  padding: 10px 12px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ena-plan-name {
  font-size: 11.5px;
  color: var(--ic-ink-soft);
  font-weight: 600;
}

.ena-plan-price {
  font-size: 16px;
  font-weight: 800;
  color: var(--ic-aurora-deep);
}

.ena-plan-note {
  font-size: 10.5px;
  color: var(--ic-muted);
}

.ena-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ena-actions :deep(.ic-btn) {
  width: 100%;
  padding: 9px 14px;
  font-size: 13px;
}

.ena-link {
  font-size: 12px;
  font-weight: 600;
  color: var(--ic-aurora-deep) !important;
  text-decoration: none !important;
  text-align: center;
  padding: 4px 0;
}

.ena-link:hover {
  text-decoration: underline !important;
}

.ena-disc {
  margin: 0;
  font-size: 10.5px;
  color: var(--ic-muted);
  text-align: center;
}

/* Mobile bar hidden on desktop */
.ena-mobile {
  display: none;
}

@media (max-width: 1279px) {
  .ena-desktop {
    display: none;
  }
  .ena-mobile {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    position: fixed;
    left: 12px;
    right: 12px;
    bottom: 12px;
    z-index: 60;
    padding: 10px 12px;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.96);
    box-shadow: var(--ic-sh-crystal);
  }
  .em-left {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }
  .em-logo {
    width: 34px;
    height: 34px;
    min-width: 34px;
    border-radius: 10px;
    padding: 4px;
  }
  .em-info {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .em-info strong {
    font-size: 12.5px;
    color: var(--ic-ink);
    white-space: nowrap;
  }
  .em-info span {
    font-size: 11px;
    color: var(--ic-aurora-deep);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .em-right {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
  .em-btn {
    padding: 7px 14px;
    font-size: 12.5px;
    font-weight: 700;
    text-decoration: none !important;
  }
  .em-close {
    border: none;
    width: 26px;
    height: 26px;
    border-radius: 999px;
    background: var(--ic-bg-glacier);
    color: var(--ic-muted);
    font-size: 16px;
    line-height: 1;
    cursor: pointer;
  }
}
</style>
