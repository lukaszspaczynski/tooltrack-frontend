// `npm run api:types` and `npm run api:types:check`: src/api/schema.d.ts from the backend's
// docs/openapi.json. Node rather than a shell one-liner, so it runs where npm uses cmd.exe (Windows).
// The backend checkout: TOOLTRACK_BACKEND_DIR, else the sibling ../Backend.
// With --check it writes to the temp directory and fails when the result differs from the committed file.
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const check = process.argv.includes('--check')
const backend = resolve(process.env.TOOLTRACK_BACKEND_DIR || '../Backend')
const spec = join(backend, 'docs', 'openapi.json')
const committed = 'src/api/schema.d.ts'
const out = check ? join(tmpdir(), 'tooltrack-schema.d.ts') : committed

if (!existsSync(spec)) {
  console.error(`api-types: ${spec} not found (set TOOLTRACK_BACKEND_DIR to the backend checkout)`)
  process.exit(1)
}

// npm sets npm_execpath to its own JS entry point; running it with node needs no shell on any
// platform. Outside npm, fall back to npx, which on Windows is a .cmd and needs one.
const args = ['openapi-typescript', spec, '-o', out]
const npm = process.env.npm_execpath
const run = npm
  ? spawnSync(process.execPath, [npm, 'exec', '--yes', '--', ...args], { stdio: 'inherit' })
  : spawnSync('npx', ['--yes', ...args], {
      stdio: 'inherit',
      shell: process.platform === 'win32',
    })
if (run.error) throw run.error
if (run.status !== 0) process.exit(run.status ?? 1)

if (check) {
  if (readFileSync(out, 'utf8') !== readFileSync(committed, 'utf8')) {
    console.error(`api-types: ${committed} differs from ${spec}; run \`npm run api:types\``)
    process.exit(1)
  }
  console.log(`api-types: ${committed} matches ${spec}`)
}
