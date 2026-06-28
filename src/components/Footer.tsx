import { Box, Text } from 'ink'
import { theme } from '../theme'

/** Key hints pinned below the content. */
export default function Footer() {
  return (
    <Box marginTop={1}>
      <Text color={theme.muted}>↑↓ / j k navigate</Text>
      <Text color={theme.muted}>   ·   </Text>
      <Text color={theme.muted}>q quit</Text>
    </Box>
  )
}
