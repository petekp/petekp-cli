import { Box, Text } from 'ink'
import { theme } from '../theme'

export interface MenuItem {
  id: string
  label: string
}

/** Vertical nav list. The active item gets a caret + accent color. */
export default function Menu({
  items,
  activeIndex,
}: {
  items: MenuItem[]
  activeIndex: number
}) {
  return (
    <Box flexDirection="column">
      {items.map((item, i) => {
        const active = i === activeIndex
        return (
          <Text key={item.id} color={active ? theme.accent : theme.muted} bold={active}>
            {active ? '› ' : '  '}
            {item.label}
          </Text>
        )
      })}
    </Box>
  )
}
