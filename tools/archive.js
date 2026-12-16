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

// Keep the standalone copy playable via file:// with no fetch or module requests.
const html = readFileSync('docs/index.html', 'utf8')
const script = /<script type="module" crossorigin src="\.\/(assets\/[^"]+)"><\/script>/
const [, file] = html.match(script)
const js = readFileSync('docs/' + file, 'utf8').replaceAll('</script', '<\\/script')
const license = ['three', 'cannon', 'montserrat', 'fredoka']
  .map((name) => readFileSync('docs/' + name + '-license.txt', 'utf8'))
  .join('\n')
  .replaceAll('*/', '* /')
const offline = html.replace(script, () => '<script type="module">/*' + license + '*/\n' + js + '</script>')
writeFileSync('docs/downloads/SnowRoll.html', offline)
writeFileSync(
  'docs/downloads/offline.zip',
  zipSync({ 'SnowRoll.html': new TextEncoder().encode(offline) }, { level: 9, mtime: new Date(2020, 0, 1) }),
)

// A portable source snapshot, independent of git, installed packages and previous builds.
const template = { 'SnowRoll.html': new TextEncoder().encode(offline) }
for (const name of [
  'index.html',
  'package.json',
  'package-lock.json',
  'vite.config.js',
  'README.md',
  'START.md',
  '.gitignore',
  '.prettierrc',
]) {
  template[name] = readFileSync(name)
}
for (const dir of ['public', 'src', 'tools', 'tests']) {
  for (const file of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!file.isFile()) continue
    const path = (file.parentPath + '/' + file.name).replaceAll('\\', '/')
    if (!path.includes('__pycache__')) template[path] = readFileSync(path)
  }
}
writeFileSync(
  'docs/downloads/SnowRoll-source.zip',
  zipSync({ SnowRoll: template }, { level: 9, mtime: new Date(2020, 0, 1) }),
)
