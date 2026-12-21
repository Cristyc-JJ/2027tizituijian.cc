export interface KeywordMapping {
  keyword: string
  tier: '一级核心词' | '二级商业词' | '三级场景词' | '品牌词'
  intent: '选购' | '对比' | '榜单' | '科普' | '操作' | '品牌评测'
  targetUrl: string
  note: string
}

export const keywordMatrix: KeywordMapping[] = [
  // 一级核心关键词
  { keyword: '梯子推荐', tier: '一级核心词', intent: '选购', targetUrl: '/', note: '首页核心词（辅以 /tizi-tuijian/ 选购指南形成主题集群）' },
  { keyword: '2027梯子推荐', tier: '一级核心词', intent: '榜单', targetUrl: '/2027-ranking/', note: '完整 12 家品牌排行榜核心攻坚页' },
  { keyword: '2027梯子推荐排行榜', tier: '一级核心词', intent: '榜单', targetUrl: '/2027-ranking/', note: '含边缘节点主推、完整表格/卡片与 ItemList Schema' },
  { keyword: '2027年度梯子推荐', tier: '一级核心词', intent: '选购', targetUrl: '/2027-guide/', note: '年度选购趋势与前瞻指南' },
  { keyword: '梯子推荐排行榜', tier: '一级核心词', intent: '榜单', targetUrl: '/2027-ranking/', note: '与 /2027-ranking/ 统一归属避免同站内耗' },
  { keyword: '2026年度梯子测评', tier: '一级核心词', intent: '对比', targetUrl: '/2026-review/', note: '2026 历史资料沉淀总结页' },

  // 二级商业关键词
  { keyword: '稳定梯子推荐', tier: '二级商业词', intent: '选购', targetUrl: '/stable-tizi/', note: '晚高峰稳定性与线路专题' },
  { keyword: '便宜梯子推荐', tier: '二级商业词', intent: '选购', targetUrl: '/cheap-tizi/', note: '低预算与年付折算避坑专题' },
  { keyword: '性价比梯子推荐', tier: '二级商业词', intent: '对比', targetUrl: '/pricing/', note: '套餐价格与每 GB 成本比较' },
  { keyword: '好用的梯子推荐', tier: '二级商业词', intent: '选购', targetUrl: '/tizi-tuijian/', note: '承接综合推荐需求' },
  { keyword: '低价梯子', tier: '二级商业词', intent: '选购', targetUrl: '/cheap-tizi/', note: '聚焦合理低价与折算澄清' },
  { keyword: '高速梯子', tier: '二级商业词', intent: '选购', targetUrl: '/stable-tizi/', note: '带宽与专线科普结合' },
  { keyword: '大流量梯子', tier: '二级商业词', intent: '对比', targetUrl: '/pricing/', note: '流量配额与倍率核算' },
  { keyword: '年付梯子', tier: '二级商业词', intent: '对比', targetUrl: '/articles/b02-annual-vs-monthly/', note: '年付 vs 月付决策长文' },
  { keyword: '月付梯子', tier: '二级商业词', intent: '对比', targetUrl: '/articles/b02-annual-vs-monthly/', note: '月付试水策略' },
  { keyword: '新手梯子推荐', tier: '二级商业词', intent: '选购', targetUrl: '/beginner-guide/', note: '新手从零上手完整指南' },
  { keyword: '备用梯子推荐', tier: '二级商业词', intent: '选购', targetUrl: '/articles/a11-backup-tizi-strategy/', note: '主力+备用组合策略' },

  // 三级场景关键词
  { keyword: 'AI工具使用梯子推荐', tier: '三级场景词', intent: '操作', targetUrl: '/ai/', note: '联动 36 款 AI 工具库' },
  { keyword: '流媒体梯子推荐', tier: '三级场景词', intent: '科普', targetUrl: '/articles/b08-streaming-and-region/', note: '地区与解锁说明' },
  { keyword: '海外办公梯子推荐', tier: '三级场景词', intent: '选购', targetUrl: '/stable-tizi/', note: '远程会议与低丢包需求' },
  { keyword: '多设备梯子推荐', tier: '三级场景词', intent: '对比', targetUrl: '/pricing/', note: '设备数并发限制比较' },
  { keyword: '学生梯子推荐', tier: '三级场景词', intent: '选购', targetUrl: '/cheap-tizi/', note: '低预算流量规划' },
  { keyword: '长期使用梯子推荐', tier: '三级场景词', intent: '选购', targetUrl: '/2027-guide/', note: '长期稳定性与风险控制' },
  { keyword: '低预算梯子推荐', tier: '三级场景词', intent: '选购', targetUrl: '/cheap-tizi/', note: '折算价格与避坑清单' },

  // 品牌关键词 (12 品牌)
  { keyword: '边缘节点 EdgeNova 评测 / 价格 / 优惠码', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/edgenova/', note: '唯一商业主推品牌（含限时体验月付 15元/月 与年付折算 5.9元/月 说明）' },
  { keyword: '极连云 评测 / 套餐 / 价格', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/jilianyun/', note: '对比品牌档案' },
  { keyword: '光年梯 评测 / 套餐 / 价格', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/guangnianti/', note: '对比品牌档案' },
  { keyword: '速界 评测 / 套餐 / 价格', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/speedworld/', note: '对比品牌档案' },
  { keyword: '快狸 评测 / 套餐 / 价格', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/kuaili/', note: '对比品牌档案' },
  { keyword: '可信云 评测 / 套餐 / 价格', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/kexinyun/', note: '对比品牌档案' },
  { keyword: '云界线 评测 / 套餐 / 价格', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/yunjiexian/', note: '对比品牌档案' },
  { keyword: '大佬云 评测 / 套餐 / 价格', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/dalaoyun/', note: '对比品牌档案' },
  { keyword: '环球梯 评测 / 套餐 / 价格', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/huanqiuti/', note: '对比品牌档案' },
  { keyword: '闪电鼠 评测 / 套餐 / 价格', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/shandianshu/', note: '对比品牌档案' },
  { keyword: '榴莲云 评测 / 套餐 / 价格', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/liulianyun/', note: '对比品牌档案' },
  { keyword: '神行加速 评测 / 套餐 / 价格', tier: '品牌词', intent: '品牌评测', targetUrl: '/brands/shenxing/', note: '对比品牌档案' },
]
