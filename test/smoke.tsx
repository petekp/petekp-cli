/**
 * Smoke test for the interactive App. ink-testing-library renders without a
 * real TTY and lets us feed keystrokes, so we can verify navigation works.
 * Run: npm test
 */
import { render } from 'ink-testing-library'
import App from '../src/app'

const ESC = String.fromCharCode(27)
const DOWN = ESC + '[B' // arrow-down

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Poll a getter until it contains `sub`, or time out. */
async function waitForText(get: () => string, sub: string, timeoutMs = 3000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    if (get().includes(sub)) return true
    await delay(30)
  }
  return false
}

function assert(cond: unknown, message: string) {
  if (!cond) {
    console.error(`x ${message}`)
    process.exitCode = 1
    return
  }
  console.log(`ok ${message}`)
}

async function main() {
  const { lastFrame, stdin, unmount } = render(<App />)
  await delay(50)

  const first = lastFrame() ?? ''
  assert(first.includes('›'), 'menu shows the active caret')
  assert(first.includes('about'), 'about section is active by default')
  assert(
    first.includes('hybrid product designer'),
    'about body text renders alongside the menu',
  )
  // The masthead animates in, so the resolved name is NOT present yet.
  assert(!first.includes('PETE PETRASH'), 'masthead starts mid-decode (animating)')

  // ...and resolves to the full name shortly after.
  const resolved = await waitForText(() => lastFrame() ?? '', 'PETE PETRASH')
  assert(resolved, 'masthead decodes to PETE PETRASH')

  // Arrow-down should advance the active section to "work".
  stdin.write(DOWN)
  await delay(50)
  const second = lastFrame() ?? ''
  assert(second.includes('Diagrammaton'), 'arrow-down switches to the work section')

  unmount()
  if (!process.exitCode) console.log('\nAll smoke checks passed.')
}

main().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
