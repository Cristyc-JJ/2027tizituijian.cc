import fs from 'node:fs'
import path from 'node:path'

const DIST = path.join(process.cwd(), 'docs', '.vitepress', 'dist')

function walkHtml(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (e.name === 'pagefind' || e.name === 'assets') continue
      walkHtml(full, acc)
    } else if (e.name.endsWith('.html')) {
      acc.push(full)
    }
  }
  return acc
}

function run() {
  const files = walkHtml(DIST)
  const titles = new Map()
  const descs = new Map()
  const missingCanonical = []
  const missingJsonLd = []
  const h1Issues = []

  for (const f of files) {
    const rel = path.relative(DIST, f).replace(/\\/g, '/')
    if (rel === '404.html') continue
    const html = fs.readFileSync(f, 'utf8')

    const tMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i)
    const title = tMatch ? tMatch[1].trim() : ''
    if (title) titles.set(title, [...(titles.get(title) || []), rel])

    const dMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
    const desc = dMatch ? dMatch[1].trim() : ''
    if (desc) descs.set(desc, [...(descs.get(desc) || []), rel])

    if (!/<link\s+rel="canonical"/i.test(html)) missingCanonical.push(rel)
    if (!/<script\s+type="application\/ld\+json"/i.test(html)) missingJsonLd.push(rel)

    const h1Count = (html.match(/<h1[\s>]/gi) || []).length
    if (h1Count !== 1) h1Issues.push({ page: rel, h1Count })
  }

  const dupTitles = [...titles.entries()].filter(([, arr]) => arr.length > 1)
  const dupDescs = [...descs.entries()].filter(([, arr]) => arr.length > 1)
  const hasSitemap = fs.existsSync(path.join(DIST, 'sitemap.xml'))
  const hasRobots = fs.existsSync(path.join(DIST, 'robots.txt'))
  const hasFeed = fs.existsSync(path.join(DIST, 'feed.xml'))
  const hasHtaccess = fs.existsSync(path.join(DIST, '.htaccess'))
  const hasPagefind = fs.existsSync(path.join(DIST, 'pagefind', 'pagefind.js'))

  const report = {
    totalHtmlPages: files.length - (files.some((f) => f.endsWith('404.html')) ? 1 : 0),
    dupTitles,
    dupDescs,
    missingCanonical,
    missingJsonLd,
    h1Issues,
    artifacts: { hasSitemap, hasRobots, hasFeed, hasHtaccess, hasPagefind },
  }

  console.log(JSON.stringify(report, null, 2))
}

run()
