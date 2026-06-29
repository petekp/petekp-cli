import { useEffect, useState } from 'react'
import { Box, useApp, useInput } from 'ink'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Footer from './components/Footer'
import Section from './components/Section'
import type { SectionId } from './components/Section'

const NAV: { id: SectionId; label: string }[] = [
  { id: 'about', label: 'about' },
  { id: 'work', label: 'work' },
  { id: 'experience', label: 'experience' },
  { id: 'contact', label: 'contact' },
]

/** Interactive portfolio: arrow keys switch sections, q quits. */
export default function App() {
  const { exit } = useApp()
  const [index, setIndex] = useState(0)

  useInput((input, key) => {
    if (input === 'q' || key.escape || (key.ctrl && input === 'c')) {
      exit()
      return
    }
    if (key.upArrow || input === 'k') {
      setIndex((i) => (i - 1 + NAV.length) % NAV.length)
    }
    if (key.downArrow || input === 'j') {
      setIndex((i) => (i + 1) % NAV.length)
    }
  })

  return (
    <Box flexDirection="column" padding={1}>
      <Hero />
      <Box marginTop={1}>
        <Box marginRight={4}>
          <Menu items={NAV} activeIndex={index} />
        </Box>
        <Box flexDirection="column" flexGrow={1}>
          <Section id={NAV[index].id} />
        </Box>
      </Box>
      <Footer />
    </Box>
  )
}

/**
 * Non-interactive fallback for when stdout isn't a TTY (e.g. `npx petekp | cat`
 * or CI). Prints every section stacked, then exits.
 */
export function StaticView() {
  const { exit } = useApp()
  useEffect(() => {
    exit()
  }, [exit])

  return (
    <Box flexDirection="column" padding={1} gap={1}>
      <Hero animate={false} />
      {NAV.map((item) => (
        <Section key={item.id} id={item.id} />
      ))}
    </Box>
  )
}
