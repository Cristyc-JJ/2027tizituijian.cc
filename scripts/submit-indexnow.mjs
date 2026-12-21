import fs from 'node:fs'
import path from 'node:path'

const HOST = '2027tizituijian.cc'
const KEY = '822d92689eeb4d52a4dc096d400cf432'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const SITEMAP_PATH = path.join(process.cwd(), 'docs', '.vitepress', 'dist', 'sitemap.xml')

async function main() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error('sitemap.xml not found. Run npm run docs:build first.')
    process.exit(1)
  }

  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8')
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())

  console.log(`[indexnow] Checking live key file: ${KEY_LOCATION}`)
  try {
    const keyRes = await fetch(KEY_LOCATION, { signal: AbortSignal.timeout(10000) })
    const keyText = (await keyRes.text()).trim()
    console.log(`[indexnow] Key file status=${keyRes.status}, matches=${keyText === KEY}`)
    if (keyRes.status !== 200 || keyText !== KEY) {
      console.error('[indexnow] Live key file is not yet deployed/matching. Wait for Cloudflare Pages deploy to finish, then re-run: node scripts/submit-indexnow.mjs')
      process.exit(2)
    }
  } catch (err) {
    console.error('[indexnow] Could not reach live key file yet:', String(err))
    process.exit(2)
  }

  console.log(`[indexnow] Submitting ${urlList.length} URLs to https://api.indexnow.org/IndexNow ...`)
  const res = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  })
  const body = await res.text()
  console.log(`[indexnow] API response: HTTP ${res.status} ${res.statusText} ${body}`)
}

main()
