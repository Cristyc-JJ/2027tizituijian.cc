import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const BASE = 'https://jctj.cc'
const DATE = '2026-12-21'

const aiLogos = [
  'chatgpt.svg', 'claude.svg', 'gemini.svg', 'deepseek.svg', 'grok.svg',
  'qwen.svg', 'kimi.svg', 'perplexity.svg', 'poe.svg', 'manus.svg', 'genspark.svg',
  'claude-code.svg', 'openai-codex.svg', 'gemini-cli.svg', 'cursor.svg', 'windsurf.svg',
  'github-copilot.svg', 'antigravity.svg', 'cline.svg', 'roo-code.svg', 'opencode.svg', 'aider.svg',
  'midjourney.svg', 'dalle.svg', 'sora.svg', 'ideogram.svg', 'krea.svg',
  'runway.svg', 'kling.svg', 'pika.svg', 'novelai.svg',
  'suno.svg', 'elevenlabs.svg', 'notion-ai.svg', 'photoroom.svg', 'magnific-ai.svg',
]

const clientLogos = [
  'verge.png', 'shadowrocket.jpg', 'v2rayn.png', 'v2rayng.png', 'meta.png',
  'flclash.webp', 'karing.jpg', 'hiddify.jpg', 'sfa.png', 'clashmi.jpg',
]

async function downloadFile(remotePath, localDir) {
  const filename = path.basename(remotePath)
  const localPath = path.join(localDir, filename)
  const url = `${BASE}${remotePath}`
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) })
    if (!res.ok) return { ok: false, url, status: res.status, localPath: '' }
    const buf = Buffer.from(await res.arrayBuffer())
    fs.writeFileSync(localPath, buf)
    return {
      ok: true,
      url,
      localPath: `/images/${path.basename(localDir)}/${filename}`,
      bytes: buf.length,
      verifiedAt: DATE,
    }
  } catch (err) {
    return { ok: false, url, error: String(err), localPath: '' }
  }
}

async function main() {
  const aiDir = path.join(ROOT, 'docs', 'public', 'images', 'ai')
  const clientDir = path.join(ROOT, 'docs', 'public', 'images', 'clients')
  const dataDir = path.join(ROOT, 'docs', '.vitepress', 'data')
  fs.mkdirSync(aiDir, { recursive: true })
  fs.mkdirSync(clientDir, { recursive: true })
  fs.mkdirSync(dataDir, { recursive: true })

  const results = []
  for (const name of aiLogos) {
    results.push(await downloadFile(`/images/ai/${name}`, aiDir))
  }
  for (const name of clientLogos) {
    results.push(await downloadFile(`/images/clients/${name}`, clientDir))
  }

  const okList = results.filter((r) => r.ok)
  const failList = results.filter((r) => !r.ok)

  fs.writeFileSync(
    path.join(dataDir, 'logo-index.json'),
    JSON.stringify({ source: BASE, verifiedAt: DATE, total: results.length, ok: okList.length, failed: failList.length, assets: results }, null, 2),
    'utf8'
  )

  console.log(`[sync-logos] Downloaded ${okList.length}/${results.length} logos from ${BASE}`)
  if (failList.length) {
    console.log('[sync-logos] Failed:', failList.map((f) => f.url))
  }
}

main()
