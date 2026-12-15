// `npm run api:types` and `npm run api:types:check`: src/api/schema.d.ts from the backend's
// docs/openapi.json. Node rather than a shell one-liner, so it runs where npm uses cmd.exe (Windows).
// The backend checkout: TOOLTRACK_BACKEND_DIR, else the sibling ../Backend.
// With --check it writes to a fresh temp directory (gates may run at once in several worktrees) and fails
// when the result differs from the committed file, line endings aside (a Windows checkout may have CRLF).
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const check = process.argv.includes('--check')
const backend = resolve(process.env.TOOLTRACK_BACKEND_DIR || '../Backend')
const spec = join(backend, 'docs', 'openapi.json')
const committed = 'src/api/schema.d.ts'

if (!existsSync(spec)) {
  console.error(`api-types: ${spec} not found (set TOOLTRACK_BACKEND_DIR to the backend checkout)`)
  process.exit(1)
}

// npm sets npm_execpath to its own JS entry point; running it with node needs no shell on any
// platform, so paths with spaces pass through intact. Hence only through npm.
const npm = process.env.npm_execpath
if (!npm) {
  console.error('api-types: run it through `npm run api:types` or `npm run api:types:check`')
  process.exit(1)
}
// Created only now, so the early exits above leave nothing behind.
const scratch = check ? mkdtempSync(join(tmpdir(), 'tooltrack-schema-')) : null
const out = scratch ? join(scratch, 'schema.d.ts') : committed
const run = spawnSync(
  process.execPath,
  [npm, 'exec', '--yes', '--', 'openapi-typescript', spec, '-o', out],
  { stdio: 'inherit' },
)
if (run.error) throw run.error
if (run.status !== 0) process.exit(run.status ?? 1)

if (scratch) {
  const lf = (file) => readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
  const same = lf(out) === lf(committed)
  rmSync(scratch, { recursive: true, force: true })
  if (!same) {
    console.error(`api-types: ${committed} differs from ${spec}; run \`npm run api:types\``)
    process.exit(1)
  }
  console.log(`api-types: ${committed} matches ${spec}`)
}
