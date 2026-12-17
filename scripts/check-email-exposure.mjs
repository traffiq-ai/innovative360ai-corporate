import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

// Check what visitors can download, including static support pages outside React.
for (const path of readdirSync('dist', { recursive: true })) {
  if (!/\.(html?|css|js|mjs|map|json|svg|txt)$/i.test(path)) continue
  const text = readFileSync(join('dist', path), 'utf8')
  if (/(?:@|%40|&#64;|&#x40;|&commat;)innovative360ai\.com\b/i.test(text)) {
    throw new Error(`Public email address in ${path}. Use the click-to-reveal pattern.`)
  }
}
