import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST_DIR = path.join(ROOT, 'docs', '.vitepress', 'dist')
const SITE_URL = 'https://2027tizituijian.cc'

function walkHtml(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === 'assets') continue
      walkHtml(full, acc)
    } else if (entry.name.endsWith('.html')) {
      acc.push(full)
    }
  }
  return acc
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function extractTag(html, regex) {
  const m = html.match(regex)
  return m ? m[1].replace(/\s+/g, ' ').trim() : ''
}

function run() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('dist directory not found:', DIST_DIR)
    process.exit(1)
  }

  // Ensure .htaccess exists in dist
  const htSrc = path.join(ROOT, 'docs', 'public', '.htaccess')
  const htDst = path.join(DIST_DIR, '.htaccess')
  if (fs.existsSync(htSrc) && !fs.existsSync(htDst)) {
    fs.copyFileSync(htSrc, htDst)
  }

  const htmlFiles = walkHtml(DIST_DIR)
  const items = []

  for (const file of htmlFiles) {
    const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/')
    if (rel === '404.html') continue
    const html = fs.readFileSync(file, 'utf8')
    const urlPath = rel === 'index.html'
      ? '/'
      : rel.endsWith('/index.html')
        ? `/${rel.slice(0, -'index.html'.length)}`
        : `/${rel.replace(/\.html$/, '')}/`

    const title = extractTag(html, /<title[^>]*>([^<]+)<\/title>/i)
      .replace(/｜2027梯子推荐$/, '')
    const desc = extractTag(html, /<meta\s+name="description"\s+content="([^"]*)"/i)
    items.push({ url: `${SITE_URL}${urlPath}`, urlPath, title, desc })
  }

  items.sort((a, b) => a.urlPath.localeCompare(b.urlPath))

  // Write clean sitemap.xml (override to guarantee trailing slash canonical consistency)
  const now = new Date().toISOString().split('T')[0]
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items
  .map(
    (it) => `  <url>
    <loc>${escapeXml(it.url)}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${it.urlPath === '/' ? 'daily' : 'weekly'}</changefreq>
    <priority>${it.urlPath === '/' ? '1.0' : it.urlPath.startsWith('/articles/') ? '0.7' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8')

  // Write RSS feed.xml (articles + key hub pages)
  const feedItems = items
    .filter((i) => i.urlPath.startsWith('/articles/') || ['/tizi-tuijian/', '/ranking/', '/2026-review/', '/2027-guide/'].includes(i.urlPath))
    .slice(0, 45)

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>2027梯子推荐 - 2027梯子推荐与深度测评</title>
    <link>${SITE_URL}/</link>
    <description>2026年度梯子测评总结与2027梯子推荐、排行榜、品牌档案、套餐价格、AI工具与客户端资料中心。</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${feedItems
  .map(
    (it) => `    <item>
      <title>${escapeXml(it.title)}</title>
      <link>${escapeXml(it.url)}</link>
      <guid isPermaLink="true">${escapeXml(it.url)}</guid>
      <description>${escapeXml(it.desc || it.title)}</description>
      <pubDate>${new Date().toUTCString()}</pubDate>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`
  fs.writeFileSync(path.join(DIST_DIR, 'feed.xml'), rssXml, 'utf8')

  console.log(`[postbuild] Indexed ${items.length} canonical URLs into sitemap.xml and ${feedItems.length} items into feed.xml`)
}

run()
