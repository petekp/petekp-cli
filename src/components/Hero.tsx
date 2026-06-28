import { Box, Text } from 'ink'
import Gradient from 'ink-gradient'
import { content } from '../content'
import { theme } from '../theme'

/** The gradient wordmark + tagline that crowns the portfolio. */
export default function Hero() {
  return (
    <Box flexDirection="column">
      <Box
        alignSelf="flex-start"
        borderStyle="double"
        borderColor={theme.accent}
        paddingX={2}
      >
        <Gradient colors={theme.gradient}>
          <Text bold>{content.name.toUpperCase()}</Text>
        </Gradient>
      </Box>
      <Box paddingLeft={1}>
        <Text color={theme.accentAlt}>{content.tagline}</Text>
      </Box>
    </Box>
  )
}
