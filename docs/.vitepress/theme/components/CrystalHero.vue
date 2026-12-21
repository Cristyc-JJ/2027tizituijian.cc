<script setup lang="ts">
import { ref } from 'vue'
import JellyButton from './JellyButton.vue'
import SearchPanel from './SearchPanel.vue'

const tiltX = ref(0)
const tiltY = ref(0)

function onHeroMove(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  const px = (e.clientX - rect.left) / rect.width - 0.5
  const py = (e.clientY - rect.top) / rect.height - 0.5
  tiltY.value = Number((px * 7).toFixed(2))
  tiltX.value = Number((-py * 6).toFixed(2))
}

function resetTilt() {
  tiltX.value = 0
  tiltY.value = 0
}
</script>

<template>
  <section class="ch-wrap" @mousemove="onHeroMove" @mouseleave="resetTilt">
    <div class="ch-inner ic-shell">
      <div class="ch-copy ic-enter">
        <span class="ic-chip ic-chip-mist ch-eyebrow">2027梯子推荐 · 2026年度测评档案与2027旗舰指南</span>
        <h1>
          <span class="h1-main">2027 梯子推荐指南</span>
          <span class="h1-sub">年度精选排行榜、稳定高性价比机场测评与选购参考</span>
        </h1>
        <p class="ch-sub">
          基于 2026 年度公开资料与交叉核验记录，系统整理 <strong>12 家主流机场品牌</strong> 的套餐价格、每 GB 折算成本、线路协议与优缺点对比；配套 <strong>36 款 AI 工具工具目录</strong>、<strong>14 款官方客户端下载库</strong>、<strong>40 篇深度文章</strong> 与 <strong>102 条排障 FAQ</strong>，让每一次选购都有据可查。
        </p>

        <div class="ch-highlight surface-crystal ic-enter ic-enter-delay-1">
          <span class="ic-chip ic-chip-promo">主推参考 · 边缘节点</span>
          <span class="ch-hl-text">
            年付优惠 45GB/月 用券折算最低约 <strong>5.9元/月</strong>（非实际月付价）· 另有<strong>限时体验月付 15元/月</strong>
          </span>
          <a href="/brands/edgenova/" class="ch-hl-link">详情 →</a>
        </div>

        <div class="ch-search ic-enter ic-enter-delay-1">
          <SearchPanel />
        </div>

        <div class="ch-actions ic-enter ic-enter-delay-2">
          <JellyButton href="/2027-ranking/" variant="primary">查看2027完整排行榜</JellyButton>
          <JellyButton href="/tizi-tuijian/" variant="soft">梯子推荐选购专题</JellyButton>
        </div>

        <div class="ch-notes ic-enter ic-enter-delay-3">
          <span>商业披露：唯一主推含推广链接</span>
          <span>数据核验：2026-12-21</span>
          <span>零虚构测速 · 实时价格以结算页为准</span>
        </div>
      </div>

      <!-- Original lightweight 3D pearl-spheres + frosted crystal glass sheet -->
      <div class="ch-stage ic-enter ic-enter-delay-2" aria-hidden="true">
        <div
          class="ch-sculpture"
          :style="{
            transform: `perspective(1100px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          }"
        >
          <div class="pearl-sphere ps-lg" />
          <div class="pearl-sphere ps-md" />
          <div class="pearl-sphere ps-sm" />
          <div class="pearl-sphere ps-xs" />
          <div class="crystal-plate">
            <div class="crystal-sheen" />
            <div class="crystal-content">
              <span class="cc-tag">2027梯子推荐</span>
              <span class="cc-year">2027</span>
              <span class="cc-caption">12 家品牌档案 · 36 款 AI 工具 · 14 款客户端</span>
              <span class="cc-meta">2026 年度资料沉淀 · 公开套餐核验 · 40 篇指南与 102 题 FAQ</span>
            </div>
          </div>
          <div class="pearl-sphere ps-front" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ch-wrap {
  position: relative;
  z-index: 25;
  padding: clamp(40px, 6vw, 72px) 0 clamp(38px, 5vw, 60px);
  overflow: visible;
}

.ch-inner {
  display: grid;
  grid-template-columns: 1.12fr 0.88fr;
  align-items: center;
  gap: clamp(28px, 4vw, 56px);
}

.ch-copy {
  position: relative;
  z-index: 30;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.ch-eyebrow {
  margin-bottom: 18px;
}

.ch-copy h1 {
  margin: 0 0 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  letter-spacing: -0.03em;
  color: var(--ic-ink);
}

.h1-main {
  font-size: clamp(2.25rem, 4.6vw, 3.65rem);
  font-weight: 800;
  line-height: 1.1;
}

.h1-sub {
  font-size: clamp(1.18rem, 2.05vw, 1.58rem);
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: -0.015em;
  color: var(--ic-aurora-deep);
}

.ch-sub {
  margin: 0 0 18px;
  max-width: 600px;
  font-size: clamp(14.5px, 1.45vw, 15.8px);
  line-height: 1.78;
  color: var(--ic-ink-soft);
}

.ch-sub strong {
  color: var(--ic-ink);
  font-weight: 700;
}

.ch-highlight {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  padding: 10px 14px;
  margin-bottom: 18px;
  max-width: 600px;
  border-radius: 18px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--ic-ink-soft);
}

.ch-hl-text strong {
  color: var(--ic-aurora-deep);
}

.ch-hl-link {
  font-weight: 700;
  color: var(--ic-aurora-deep);
  text-decoration: none;
  white-space: nowrap;
}

.ch-notes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin-top: 16px;
  font-size: 12px;
  color: var(--ic-muted);
}

.cc-meta {
  font-size: 11.5px;
  line-height: 1.5;
  color: var(--ic-muted);
}

.ch-search {
  position: relative;
  z-index: 60;
  width: 100%;
  max-width: 560px;
  margin-bottom: 24px;
}

.ch-search :deep(.ic-search-panel) {
  margin: 0;
  max-width: 100%;
}

.ch-actions {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

/* 3D Pearl Spheres + Frosted Crystal Sheet (Matching Reference Image 2) */
.ch-stage {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 330px;
}

.ch-sculpture {
  position: relative;
  width: min(440px, 100%);
  height: 330px;
  transition: transform 320ms var(--ic-ease);
  transform-style: preserve-3d;
}

.pearl-sphere {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 28%, #ffffff 0%, #f5f7fc 48%, #dce4f5 88%, #eef2fb 100%);
  box-shadow:
    0 24px 50px rgba(48, 76, 138, 0.1),
    inset -8px -10px 22px rgba(176, 194, 232, 0.34),
    inset 6px 8px 16px rgba(255, 255, 255, 1);
}

.ps-lg {
  width: 170px;
  height: 170px;
  right: 12px;
  top: 46px;
  animation: icFloatSlow 9s ease-in-out infinite;
}

.ps-md {
  width: 108px;
  height: 108px;
  left: 56px;
  top: 10px;
  animation: icFloatAlt 10s ease-in-out infinite;
}

.ps-sm {
  width: 74px;
  height: 74px;
  right: 68px;
  top: 0;
  animation: icFloatSlow 7.5s ease-in-out infinite reverse;
}

.ps-xs {
  width: 104px;
  height: 104px;
  left: 0;
  bottom: 42px;
  animation: icFloatAlt 8.5s ease-in-out infinite reverse;
}

.ps-front {
  width: 82px;
  height: 82px;
  right: 112px;
  bottom: 6px;
  z-index: 4;
  animation: icFloatSlow 8s ease-in-out infinite;
}

.crystal-plate {
  position: absolute;
  left: 34px;
  right: 34px;
  top: 56px;
  bottom: 46px;
  z-index: 3;
  border-radius: 34px;
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.68) 0%,
    rgba(232, 236, 250, 0.34) 55%,
    rgba(221, 235, 255, 0.42) 100%
  );
  backdrop-filter: blur(22px) saturate(150%);
  -webkit-backdrop-filter: blur(22px) saturate(150%);
  box-shadow:
    0 28px 66px rgba(48, 76, 138, 0.12),
    inset 0 2px 2px rgba(255, 255, 255, 0.96),
    inset 0 -2px 8px rgba(221, 235, 255, 0.45);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px;
}

.crystal-sheen {
  position: absolute;
  inset: -20%;
  background: radial-gradient(circle at 24% 20%, rgba(255, 255, 255, 0.8), transparent 46%);
  pointer-events: none;
}

.crystal-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
}

.cc-tag {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ic-aurora-deep);
}

.cc-year {
  font-size: clamp(3rem, 5vw, 4.2rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--ic-ink);
}

.cc-caption {
  font-size: 13px;
  line-height: 1.5;
  color: var(--ic-ink-soft);
}

@media (max-width: 959px) {
  .ch-inner {
    grid-template-columns: 1fr;
    text-align: center;
  }
  .ch-copy {
    align-items: center;
    text-align: center;
  }
  .ch-highlight,
  .ch-notes {
    justify-content: center;
  }
  .ch-search {
    margin-left: auto;
    margin-right: auto;
  }
  .ch-actions {
    justify-content: center;
  }
  .ch-stage {
    min-height: 250px;
  }
  .ch-sculpture {
    height: 250px;
    max-width: 360px;
  }
  .crystal-plate {
    left: 20px;
    right: 20px;
    top: 38px;
    bottom: 28px;
  }
  .ps-lg {
    width: 130px;
    height: 130px;
  }
  .ps-md {
    width: 82px;
    height: 82px;
  }
  .ps-xs {
    width: 78px;
    height: 78px;
  }
  .ps-front {
    width: 60px;
    height: 60px;
    right: 68px;
  }
}

@media (max-width: 480px) {
  .ch-stage {
    min-height: 220px;
  }
  .ch-sculpture {
    height: 220px;
  }
  .crystal-plate {
    padding: 20px;
    border-radius: 26px;
  }
}
</style>
