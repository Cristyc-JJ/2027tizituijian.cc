import { defineConfig } from 'vitepress'

const SITE_URL = 'https://2027tizituijian.cc'

export default defineConfig({
  lang: 'zh-CN',
  title: '2027梯子推荐',
  titleTemplate: ':title｜2027梯子推荐',
  description: '2026年度梯子测评总结与2027梯子推荐、排行榜、品牌档案、套餐实际成本比较、AI工具与客户端资料中心。',
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: false,

  vite: {
    build: {
      rollupOptions: {
        external: ['/pagefind/pagefind.js'],
      },
    },
  },

  sitemap: {
    hostname: SITE_URL,
    transformItems: (items) => {
      return items.filter((item) => {
        const url = item.url || ''
        if (url.includes('404')) return false
        return true
      })
    },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#1f82eb' }],
    ['meta', { name: 'author', content: '2027梯子推荐' }],
    ['meta', { property: 'og:site_name', content: '2027梯子推荐' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '2027梯子推荐 RSS', href: '/feed.xml' }],
  ],

  transformPageData(pageData) {
    const cleanPath = pageData.relativePath
      .replace(/((^|\/)index)?\.md$/, '$2')
    const urlPath = cleanPath ? `/${cleanPath.replace(/^\/+/, '').replace(/\/+$/, '')}/` : '/'
    const canonicalUrl = `${SITE_URL}${urlPath}`

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push([
      'link',
      { rel: 'canonical', href: canonicalUrl },
    ])
    pageData.frontmatter.head.push([
      'meta',
      { property: 'og:url', content: canonicalUrl },
    ])
    pageData.frontmatter.head.push([
      'meta',
      {
        property: 'og:title',
        content: pageData.title ? `${pageData.title}｜2027梯子推荐` : '2027梯子推荐指南｜2027梯子推荐',
      },
    ])
    pageData.frontmatter.head.push([
      'meta',
      {
        property: 'og:description',
        content: pageData.description || '2026年度梯子测评总结与2027梯子推荐、排行榜及选购指南。',
      },
    ])

    // Structured data JSON-LD
    const isHome = pageData.relativePath === 'index.md'
    const schemas: Record<string, unknown>[] = []

    if (isHome) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: '2027梯子推荐',
        alternateName: '2027tizituijian.cc',
        url: SITE_URL,
        description: '2026年度梯子测评总结与2027梯子推荐、排行榜及选购指南。',
        inLanguage: 'zh-CN',
      })
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: '2027梯子推荐',
        url: SITE_URL,
        logo: `${SITE_URL}/logo.svg`,
      })
    } else {
      const breadcrumbs = [
        {
          '@type': 'ListItem',
          position: 1,
          name: '首页',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: pageData.title || '页面',
          item: canonicalUrl,
        },
      ]
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs,
      })

      if (pageData.relativePath === '2027-ranking/index.md') {
        const brandNames = [
          ['边缘节点 EdgeNova', '/brands/edgenova/'],
          ['极连云', '/brands/jilianyun/'],
          ['光年梯', '/brands/guangnianti/'],
          ['速界', '/brands/speedworld/'],
          ['快狸', '/brands/kuaili/'],
          ['可信云', '/brands/kexinyun/'],
          ['云界线', '/brands/yunjiexian/'],
          ['大佬云', '/brands/dalaoyun/'],
          ['环球梯', '/brands/huanqiuti/'],
          ['闪电鼠', '/brands/shandianshu/'],
          ['榴莲云', '/brands/liulianyun/'],
          ['神行加速', '/brands/shenxing/'],
        ]
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: '2027梯子推荐排行榜：12家品牌年度综合对比',
          numberOfItems: 12,
          itemListElement: brandNames.map(([name, url], i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name,
            url: `${SITE_URL}${url}`,
          })),
        })
      }

      if (
        pageData.relativePath.startsWith('articles/') ||
        pageData.relativePath.startsWith('brands/') ||
        ['tizi-tuijian/index.md', 'ranking/index.md', '2027-ranking/index.md', '2026-review/index.md', '2027-guide/index.md'].includes(
          pageData.relativePath
        )
      ) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: pageData.title,
          description: pageData.description || '2027梯子推荐深度资料',
          url: canonicalUrl,
          inLanguage: 'zh-CN',
          author: {
            '@type': 'Organization',
            name: '2027梯子推荐',
          },
          publisher: {
            '@type': 'Organization',
            name: '2027梯子推荐',
            logo: {
              '@type': 'ImageObject',
              url: `${SITE_URL}/logo.svg`,
            },
          },
          dateModified: pageData.frontmatter.updatedAt || '2026-12-21',
        })
      }
    }

    if (schemas.length > 0) {
      pageData.frontmatter.head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(schemas.length === 1 ? schemas[0] : schemas),
      ])
    }
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '2027梯子推荐',
    outline: {
      level: [2, 3],
      label: '本页目录',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    lastUpdated: {
      text: '最后核验与更新',
      formatOptions: {
        dateStyle: 'medium',
      },
    },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '知识库导航',
    darkModeSwitchLabel: '外观',
    appearance: false,

    nav: [
      { text: '首页', link: '/' },
      { text: '梯子推荐 HOT', link: '/tizi-tuijian/' },
      { text: '2027年度榜单', link: '/2027-ranking/' },
      { text: '2026年度总结', link: '/2026-review/' },
      {
        text: '品牌档案',
        items: [
          { text: '全部十二家品牌', link: '/brands/' },
          { text: '边缘节点 EdgeNova（主推）', link: '/brands/edgenova/' },
          { text: '极连云', link: '/brands/jilianyun/' },
          { text: '光年梯', link: '/brands/guangnianti/' },
          { text: '速界', link: '/brands/speedworld/' },
          { text: '快狸', link: '/brands/kuaili/' },
          { text: '可信云', link: '/brands/kexinyun/' },
          { text: '云界线', link: '/brands/yunjiexian/' },
          { text: '大佬云', link: '/brands/dalaoyun/' },
          { text: '环球梯', link: '/brands/huanqiuti/' },
          { text: '闪电鼠', link: '/brands/shandianshu/' },
          { text: '榴莲云', link: '/brands/liulianyun/' },
          { text: '神行加速', link: '/brands/shenxing/' },
        ],
      },
      { text: '套餐价格', link: '/pricing/' },
      { text: 'AI工具', link: '/ai/' },
      { text: '客户端', link: '/clients/' },
      { text: '使用教程', link: '/tutorials/' },
      { text: '知识百科', link: '/knowledge/' },
      { text: 'FAQ', link: '/faq/' },
    ],

    sidebar: {
      '/': [
        {
          text: '核心导览与年度榜单',
          items: [
            { text: '2027梯子推荐排行榜', link: '/2027-ranking/' },
            { text: '梯子推荐专题指南', link: '/tizi-tuijian/' },
            { text: 'S/A/B 分级简榜', link: '/ranking/' },
            { text: '2026年度测评总结', link: '/2026-review/' },
            { text: '2027年度选购指南', link: '/2027-guide/' },
          ],
        },
        {
          text: '专题选购与套餐成本',
          items: [
            { text: '套餐价格与每GB成本', link: '/pricing/' },
            { text: '便宜梯子推荐专题', link: '/cheap-tizi/' },
            { text: '稳定梯子推荐专题', link: '/stable-tizi/' },
            { text: '新手选购指南', link: '/beginner-guide/' },
          ],
        },
        {
          text: '十二家品牌档案库',
          collapsed: false,
          items: [
            { text: '全部品牌总览', link: '/brands/' },
            { text: '边缘节点 EdgeNova ★主推', link: '/brands/edgenova/' },
            { text: '极连云', link: '/brands/jilianyun/' },
            { text: '光年梯', link: '/brands/guangnianti/' },
            { text: '速界', link: '/brands/speedworld/' },
            { text: '快狸', link: '/brands/kuaili/' },
            { text: '可信云', link: '/brands/kexinyun/' },
            { text: '云界线', link: '/brands/yunjiexian/' },
            { text: '大佬云', link: '/brands/dalaoyun/' },
            { text: '环球梯', link: '/brands/huanqiuti/' },
            { text: '闪电鼠', link: '/brands/shandianshu/' },
            { text: '榴莲云', link: '/brands/liulianyun/' },
            { text: '神行加速', link: '/brands/shenxing/' },
          ],
        },
        {
          text: 'AI工具与客户端中心',
          items: [
            { text: 'AI工具资料库', link: '/ai/' },
            { text: '客户端下载与兼容库', link: '/clients/' },
            { text: '客户端使用教程', link: '/tutorials/' },
            { text: '梯子知识百科', link: '/knowledge/' },
            { text: 'FAQ 100+ 问题库', link: '/faq/' },
          ],
        },
        {
          text: '深度文章库（40篇）',
          collapsed: true,
          items: [
            { text: '文章库总目录', link: '/articles/' },
            { text: 'A. 推荐与年度排行（12篇）', link: '/articles/#cat-a' },
            { text: 'B. 选购与套餐分析（10篇）', link: '/articles/#cat-b' },
            { text: 'C. 客户端与AI工具（10篇）', link: '/articles/#cat-c' },
            { text: 'D. 使用与故障排查（8篇）', link: '/articles/#cat-d' },
          ],
        },
        {
          text: '透明度与规范',
          items: [
            { text: '关于2027梯子推荐', link: '/about/' },
            { text: '测评与核验方法论', link: '/methodology/' },
            { text: '商业推广披露声明', link: '/disclosure/' },
            { text: 'HTML 网站地图', link: '/sitemap/' },
          ],
        },
      ],
    },

    footer: {
      message:
        '声明：本站含推广合作链接（唯一重点主推：边缘节点 EdgeNova），详见 <a href="/disclosure/">商业推广披露</a> 与 <a href="/methodology/">核验方法论</a>。',
      copyright: '© 2026–2027 2027梯子推荐 · 2027tizituijian.cc',
    },
  },
})
