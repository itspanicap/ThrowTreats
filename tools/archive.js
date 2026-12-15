import { zipSync } from 'fflate'
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs'
mkdirSync('docs/downloads', { recursive: true })
for (const mode of ['crazygames', 'playgama']) {
  const dir = 'dist/' + mode
  const content = {}
  for (const file of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!file.isFile()) continue
    const path = file.parentPath + '/' + file.name
    content[path.slice(dir.length + 1).replaceAll('\\', '/')] = readFileSync(path)
  }
  if (!content['index.html']) throw Error('index.html missing in ' + mode)
  const archive = zipSync(content, { level: 9, mtime: new Date(2020, 0, 1) })
  writeFileSync('docs/downloads/' + mode + '.zip', archive)
}
