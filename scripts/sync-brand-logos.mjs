import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const OUT_DIR = path.join(ROOT, 'docs', 'public', 'images', 'brands')
const DATA_DIR = path.join(ROOT, 'docs', '.vitepress', 'data')
fs.mkdirSync(OUT_DIR, { recursive: true })
fs.mkdirSync(DATA_DIR, { recursive: true })

const targets = [
  { slug: 'edgenova', url: 'https://fanqiangjichang.cc/images/brands/bianyuanjiedian.webp', fallback: 'https://jichangssr.vip/images/brands/edgenova.webp' },
  { slug: 'jilianyun', url: 'https://fanqiangjichang.cc/images/brands/jilianyun.webp', fallback: 'https://jichangssr.vip/images/brands/jiliancloud.webp' },
  { slug: 'guangnianti', url: 'https://fanqiangjichang.cc/images/brands/guangnianti.webp', fallback: 'https://jichangssr.vip/images/brands/lightyear.webp' },
  { slug: 'speedworld', url: 'https://fanqiangjichang.cc/images/brands/sujie.webp', fallback: 'https://jichangssr.vip/images/brands/speedworld.webp' },
  { slug: 'kuaili', url: 'https://fanqiangjichang.cc/images/brands/kuaili.webp', fallback: 'https://jichangssr.vip/images/brands/kuaili.webp' },
  { slug: 'kexinyun', url: 'https://fanqiangjichang.cc/images/brands/kexinyun.webp', fallback: 'https://jichangssr.vip/images/brands/kosing.webp' },
  { slug: 'yunjiexian', url: 'https://fanqiangjichang.cc/images/brands/yunjiexian.webp', fallback: 'https://jichangssr.vip/images/brands/yunjiexian.webp' },
  { slug: 'dalaoyun', url: 'https://fanqiangjichang.cc/images/brands/dalaoyun.webp', fallback: 'https://jichangssr.vip/images/brands/dalaoyun.webp' },
  { slug: 'huanqiuti', url: 'https://fanqiangjichang.cc/images/brands/huanqiuti.webp', fallback: 'https://jichangssr.vip/images/brands/huanqiuti.webp' },
  { slug: 'shandianshu', url: 'https://fanqiangjichang.cc/images/brands/shandianshu.webp', fallback: 'https://jichangssr.vip/images/brands/shandianshu.webp' },
  { slug: 'liulianyun', url: 'https://fanqiangjichang.cc/images/brands/liulianyun.webp', fallback: 'https://jichangssr.vip/images/brands/liulianyun.webp' },
  { slug: 'shenxing', url: 'https://fanqiangjichang.cc/images/brands/shenxingjiasu.webp', fallback: 'https://jichangssr.vip/images/brands/shenxing.webp' },
]

async function tryFetch(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

async function main() {
  const assets = []
  for (const t of targets) {
    let usedUrl = t.url
    let buf = null
    try {
      buf = await tryFetch(t.url)
    } catch {
      usedUrl = t.fallback
      try {
        buf = await tryFetch(t.fallback)
      } catch (err) {
        assets.push({ slug: t.slug, ok: false, error: String(err) })
        continue
      }
    }
    const localFile = `${t.slug}.webp`
    fs.writeFileSync(path.join(OUT_DIR, localFile), buf)
    assets.push({
      slug: t.slug,
      ok: true,
      source: usedUrl,
      localPath: `/images/brands/${localFile}`,
      bytes: buf.length,
      verifiedAt: '2026-12-21',
    })
  }
  const okCount = assets.filter((a) => a.ok).length
  fs.writeFileSync(
    path.join(DATA_DIR, 'brand-logo-index.json'),
    JSON.stringify({ total: targets.length, ok: okCount, verifiedAt: '2026-12-21', assets }, null, 2),
    'utf8'
  )
  console.log(`[sync-brand-logos] Downloaded ${okCount}/${targets.length} real airport logos`)
  const failed = assets.filter((a) => !a.ok)
  if (failed.length) console.log('[sync-brand-logos] Failed:', failed)
}

main()
