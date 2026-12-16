// Publish only the committed docs tree. An unrelated or newer remote commit
// must never be overwritten by a force push.
import { execFileSync } from 'node:child_process'
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
if (git('branch', '--show-current') !== 'main' || git('status', '--porcelain', '--', 'docs')) {
  throw Error('Commit docs on main first')
}
git(
  'fetch',
  'origin',
  'refs/heads/main:refs/remotes/origin/main',
  'refs/heads/gh-pages:refs/remotes/origin/gh-pages',
)
const source = git('rev-parse', 'HEAD')
if (source !== git('rev-parse', 'origin/main')) throw Error('Push main first')
const tree = git('rev-parse', 'HEAD:docs')
const previous = git('rev-parse', 'origin/gh-pages')
if (tree !== git('rev-parse', previous + '^{tree}')) {
  const next = git(
    'commit-tree',
    tree,
    '-p',
    previous,
    '-m',
    'Publish Snow Roll Simulator from ' + source.slice(0, 8),
  )
  git('push', 'origin', next + ':refs/heads/gh-pages')
}
