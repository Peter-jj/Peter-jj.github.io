// Inline the shared bundle so the pages open directly from the filesystem.
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const review = new URL('review/', dist)
await mkdir(review, { recursive: true })

for (const [entry, filename] of [['index.html', 'Jun-Jiang.html'], ['publications.html', 'publications.html'], ['service.html', 'service.html']]) {
  let html = await readFile(new URL(entry, dist), 'utf8')
  const script = html.match(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/)
  const style = html.match(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
  if (!script || !style) throw new Error('Missing built assets for ' + entry)
  const js = await readFile(new URL(script[1], dist), 'utf8')
  const css = await readFile(new URL(style[1], dist), 'utf8')
  html = html.replace('<html ', '<html data-home="./Jun-Jiang.html" ')
  html = html.replace(script[0], '').replace(style[0], () => '<style>' + css + '</style>')
  html = html.replace('</body>', () => '<script type="module">' + js.replace(/<\/script/gi, '<\\/script') + '</script></body>')
  await writeFile(new URL(filename, review), html)
}
