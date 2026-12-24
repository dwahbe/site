import { readFileSync, existsSync } from 'node:fs'
const lock = JSON.parse(readFileSync('bun.lock', 'utf8').replace(/,(\s*[}\]])/g, '$1'))
let ok = 0, missing = [], wrong = [], other = []
for (const [key, val] of Object.entries(lock.packages)) {
  const parts = key.match(/(@[^/]+\/)?[^/]+/g)
  const dir = 'node_modules/' + parts.join('/node_modules/')
  const want = val[0].slice(val[0].lastIndexOf('@') + 1)
  const meta = val[2] || {}
  const f = dir + '/package.json'
  if (!existsSync(f)) (meta.os || meta.cpu || /wasm|emnapi|napi-rs|tybys/.test(key) ? other : missing).push(key + '@' + want)
  else { const v = JSON.parse(readFileSync(f)).version; v === want ? ok++ : wrong.push(`${key} want ${want} got ${v}`) }
}
console.log('CHECK node', process.version, 'packages ok', ok, 'of', Object.keys(lock.packages).length)
console.log('CHECK missing', JSON.stringify(missing), 'wrong', JSON.stringify(wrong))
console.log('CHECK absent for other platforms', other.length, other.join(' '))
