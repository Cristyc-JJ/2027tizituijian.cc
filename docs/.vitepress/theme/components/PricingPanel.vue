<script setup lang="ts">
const rows = [
  { brand: '边缘节点', badge: '主推', plan: '限时体验月付', price: '15元/月', ref: '实际月付价', traffic: '结算页为准', note: '低门槛试水入口', url: '/brands/edgenova/' },
  { brand: '边缘节点', badge: '主推', plan: '年付优惠套餐', price: '券后约 5.9元/月', ref: '非实际月付价', traffic: '45GB/月', note: '按年付及优惠券折算', url: '/brands/edgenova/' },
  { brand: '极连云', badge: 'A级', plan: '基础套餐', price: '¥18/月 · ¥172.8/年', ref: '月付 ¥0.18/GB', traffic: '100GB/月', note: '公开参考资料', url: '/brands/jilianyun/' },
  { brand: '光年梯', badge: 'A级', plan: '入门版', price: '¥18/月 · ¥172.8/年', ref: '月付 ¥0.16/GB', traffic: '110GB/月', note: '公开参考资料', url: '/brands/guangnianti/' },
  { brand: '速界', badge: 'A级', plan: '极速版', price: '¥25/月 · ¥255/年', ref: '月付 ¥0.17/GB', traffic: '150GB/月', note: '公开参考资料', url: '/brands/speedworld/' },
  { brand: '快狸', badge: 'A级', plan: '月猩小包', price: '¥15/月', ref: '月付 ¥0.30/GB', traffic: '50GB/月', note: '公开参考资料', url: '/brands/kuaili/' },
  { brand: '可信云', badge: 'A级', plan: '月付小流量包', price: '¥15/月 · ¥96/年', ref: '年付折算 ¥8/月', traffic: '60GB/月', note: '公开参考资料', url: '/brands/kexinyun/' },
]
</script>

<template>
  <div class="pp-wrap surface-crystal">
    <div class="pp-scroll">
      <table class="pp-table">
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>公开价格</th>
            <th>折算 / 每 GB</th>
            <th>月流量</th>
            <th>口径说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(r, idx) in rows" :key="idx">
            <td>
              <a :href="r.url" class="pp-brand">
                <span>{{ r.brand }}</span>
                <span class="ic-chip" :class="r.badge === '主推' ? 'ic-chip-promo' : 'ic-chip-mist'">{{ r.badge }}</span>
              </a>
            </td>
            <td>{{ r.plan }}</td>
            <td class="pp-price">{{ r.price }}</td>
            <td>{{ r.ref }}</td>
            <td>{{ r.traffic }}</td>
            <td>{{ r.note }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.pp-wrap {
  padding: 18px 20px;
  border-radius: var(--ic-r-lg);
}

.pp-scroll {
  overflow-x: auto;
}

.pp-table {
  width: 100%;
  min-width: 680px;
  border-collapse: separate;
  border-spacing: 0 8px;
}

.pp-table th {
  padding: 10px 14px;
  text-align: left;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--ic-muted);
}

.pp-table tbody tr {
  background: var(--ic-pearl);
  box-shadow: var(--ic-sh-pearl-sm);
  transition: transform 200ms var(--ic-ease);
}

.pp-table tbody tr:hover {
  transform: translateY(-2px);
}

.pp-table td {
  padding: 14px;
  font-size: 13.5px;
  color: var(--ic-ink-soft);
}

.pp-table td:first-child {
  border-radius: 16px 0 0 16px;
}

.pp-table td:last-child {
  border-radius: 0 16px 16px 0;
}

.pp-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ic-ink) !important;
  font-weight: 700;
  text-decoration: none !important;
}

.pp-price {
  font-weight: 700;
  color: var(--ic-aurora-deep);
}
</style>
