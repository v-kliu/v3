import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

// Vercel treats exit 0 as "skip the build" and exit 1 as "build". Any other code
// fails the deployment, so the command must only ever return 0 or 1.
const SKIP = 0
const BUILD = 1
const VERCEL_CLONE_DEPTH = 10

const config = JSON.parse(readFileSync('vercel.json', 'utf8')) as { ignoreCommand: string }

// Drop inherited GIT_* variables so these commands can never touch the real repo.
const cleanEnv: NodeJS.ProcessEnv = { ...process.env }
for (const key of Object.keys(cleanEnv)) {
  if (key.startsWith('GIT_')) delete cleanEnv[key]
}

let root: string
let origin: string
let deployedSha: string

function git(cwd: string, ...args: string[]): string {
  return execFileSync('git', args, { cwd, env: cleanEnv, encoding: 'utf8' }).trim()
}

function commit(file: string, content: string): string {
  writeFileSync(join(origin, file), content)
  git(origin, 'add', '.')
  git(
    origin,
    '-c', 'user.name=test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false',
    'commit', '-q', '-m', `update ${file}`,
  )
  return git(origin, 'rev-parse', 'HEAD')
}

function runIgnoreCommand(sha: string, previousSha: string): number | null {
  const clone = mkdtempSync(join(root, 'clone-'))
  git(clone, 'init', '-q')
  git(clone, 'fetch', '-q', `--depth=${VERCEL_CLONE_DEPTH}`, pathToFileURL(origin).href, sha)
  git(clone, 'checkout', '-q', 'FETCH_HEAD')
  return spawnSync('sh', ['-c', config.ignoreCommand], {
    cwd: clone,
    env: { ...cleanEnv, VERCEL_GIT_PREVIOUS_SHA: previousSha },
  }).status
}

describe('vercel ignoreCommand', () => {
  beforeAll(() => {
    root = mkdtempSync(join(tmpdir(), 'vercel-ignore-'))
    origin = join(root, 'origin')
    mkdirSync(origin)
    git(origin, 'init', '-q')
    deployedSha = commit('app.ts', 'v1')
  })

  afterAll(() => {
    if (root) rmSync(root, { recursive: true, force: true })
  })

  it('builds when there is no previous deployment', () => {
    expect(runIgnoreCommand(deployedSha, '')).toBe(BUILD)
  })

  it('skips README-only commits and builds code changes', () => {
    const readmeSha = commit('README.md', 'one')
    expect(runIgnoreCommand(readmeSha, deployedSha)).toBe(SKIP)
    const codeSha = commit('app.ts', 'v2')
    expect(runIgnoreCommand(codeSha, deployedSha)).toBe(BUILD)
  })

  it('builds when the previous deployment is outside the shallow clone', () => {
    let sha = ''
    for (let i = 0; i < VERCEL_CLONE_DEPTH; i++) sha = commit('README.md', `run ${i}`)
    expect(runIgnoreCommand(sha, deployedSha)).toBe(BUILD)
  })
})
