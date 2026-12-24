// Temporary: removed before merge. Compares node_modules with bun.lock.
import fs from 'node:fs'
const lock = JSON.parse(
  fs.readFileSync('bun.lock', 'utf8').replace(/,(\s*[}\]])/g, '$1'),
)
let ok = 0
let nested = 0
const bad = []
const skipped = []
for (const [key, entry] of Object.entries(lock.packages)) {
  const parts = key.match(/(@[^/]+\/)?[^/]+/g)
  const file = 'node_modules/' + parts.join('/node_modules/') + '/package.json'
  const want = entry[0].slice(entry[0].lastIndexOf('@') + 1)
  const meta = entry.find((e) => e && typeof e === 'object') || {}
  if (!fs.existsSync(file)) {
    ;(meta.os || meta.cpu ? skipped : bad).push(`missing ${key}@${want}`)
    continue
  }
  const got = JSON.parse(fs.readFileSync(file, 'utf8')).version
  if (got !== want) bad.push(`${key}: want ${want}, got ${got}`)
  else {
    ok++
    if (parts.length > 1) nested++
  }
}
console.log(`INSTALL-CHECK node ${process.version}: ${ok} match (${nested} nested), ${skipped.length} other-platform absent, ${bad.length} problems`)
for (const b of bad) console.log('INSTALL-CHECK problem:', b)
