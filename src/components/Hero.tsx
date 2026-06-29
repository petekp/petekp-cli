import { useEffect, useState } from 'react'
import { Box, Text } from 'ink'
import Gradient from 'ink-gradient'
import { content } from '../content'
import { theme } from '../theme'

/** Glyphs the name flickers through while "decoding". */
const GLITCH_CHARS = '!<>-_\\/[]{}=+*^?#&%$@01'.split('')

const randomGlitch = () => GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]

/** Replace every non-space character with a random glyph. */
function scramble(target: string): string {
  let out = ''
  for (const ch of target) out += ch === ' ' ? ' ' : randomGlitch()
  return out
}

const FRAME_MS = 45
const FRAMES_PER_REVEAL = 2

/**
 * The gradient wordmark. When `animate` is true it performs a one-time
 * left-to-right "decode" reveal; when false it renders the final name
 * immediately (used for the non-TTY / piped fallback so output is clean).
 */
export default function Hero({ animate = true }: { animate?: boolean }) {
  const target = content.name.toUpperCase()
  const [display, setDisplay] = useState(() => (animate ? scramble(target) : target))

  useEffect(() => {
    if (!animate) return
    let frame = 0
    const id = setInterval(() => {
      frame += 1
      const revealed = Math.floor(frame / FRAMES_PER_REVEAL)
      if (revealed >= target.length) {
        setDisplay(target)
        clearInterval(id)
        return
      }
      let out = ''
      for (let i = 0; i < target.length; i++) {
        const ch = target[i]
        if (ch === ' ') out += ' '
        else if (i < revealed) out += ch
        else out += randomGlitch()
      }
      setDisplay(out)
    }, FRAME_MS)
    return () => clearInterval(id)
  }, [animate, target])

  return (
    <Box flexDirection="column">
      <Box
        alignSelf="flex-start"
        borderStyle="double"
        borderColor={theme.accent}
        paddingX={2}
      >
        <Gradient colors={theme.gradient}>
          <Text bold>{display}</Text>
        </Gradient>
      </Box>
      <Box paddingLeft={1}>
        <Text color={theme.accentAlt}>{content.tagline}</Text>
      </Box>
    </Box>
  )
}
