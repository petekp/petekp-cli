import { Box, Text } from 'ink'
import Link from 'ink-link'
import { content } from '../content'
import { theme } from '../theme'

export type SectionId = 'about' | 'work' | 'experience' | 'contact'

function Title({ children }: { children: string }) {
  return (
    <Text color={theme.accentAlt} bold>
      {children}
    </Text>
  )
}

function About() {
  return (
    <Box flexDirection="column" gap={1}>
      <Title>about</Title>
      {content.about.map((paragraph, i) => (
        <Text key={i} color={theme.text}>
          {paragraph}
        </Text>
      ))}
    </Box>
  )
}

function Work() {
  return (
    <Box flexDirection="column" gap={1}>
      <Title>work</Title>
      {content.projects.map((p) => (
        <Box key={p.name} flexDirection="column">
          <Box>
            <Text color={theme.accent} bold>
              {p.name}
            </Text>
            {p.year ? <Text color={theme.muted}> · {p.year}</Text> : null}
          </Box>
          <Text color={theme.text}>{p.description}</Text>
          {p.url ? (
            <Link url={p.url}>
              <Text color={theme.accentAlt} underline>
                {p.url.replace(/^https?:\/\//, '')}
              </Text>
            </Link>
          ) : null}
        </Box>
      ))}
    </Box>
  )
}

function Experience() {
  return (
    <Box flexDirection="column" gap={1}>
      <Title>experience</Title>
      {content.experience.map((r, i) => (
        <Box key={i} flexDirection="column">
          <Box>
            <Text color={theme.accent} bold>
              {r.title}
            </Text>
            <Text color={theme.text}> · {r.company}</Text>
          </Box>
          <Text color={theme.muted}>{r.period}</Text>
          {r.note ? <Text color={theme.text}>{r.note}</Text> : null}
        </Box>
      ))}
    </Box>
  )
}

function Contact() {
  return (
    <Box flexDirection="column" gap={1}>
      <Title>contact</Title>
      <Box flexDirection="column">
        {content.contact.map((c) => (
          <Box key={c.label}>
            <Box width={12}>
              <Text color={theme.muted}>{c.label}</Text>
            </Box>
            <Link url={c.url}>
              <Text color={theme.accentAlt} underline>
                {c.value}
              </Text>
            </Link>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

/** Renders the body for whichever section is active. */
export default function Section({ id }: { id: SectionId }) {
  switch (id) {
    case 'about':
      return <About />
    case 'work':
      return <Work />
    case 'experience':
      return <Experience />
    case 'contact':
      return <Contact />
  }
}
