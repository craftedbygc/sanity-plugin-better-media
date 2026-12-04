import {Badge, Box, Flex, Stack, Switch, Text, TextInput} from '@sanity/ui'
import type {ComponentProps} from 'react'

import {useAltTextConfig, type AltTextLanguage} from '../lib/altText'

/** "Alt text" label, missing badge and decorative switch */
export function AltTextHeader(props: {
  isMissing: boolean
  decorative: boolean
  disabled?: boolean
  onDecorativeChange: (decorative: boolean) => void
}) {
  const {level} = useAltTextConfig()
  const isError = level === 'error'

  return (
    <Flex align="center" gap={2}>
      <Text size={1} weight="medium">
        Alt text
      </Text>
      {level && props.isMissing && (
        <Badge tone={isError ? 'critical' : 'caution'} fontSize={0}>
          {isError ? 'Required' : 'Missing'}
        </Badge>
      )}
      <Box flex={1} />
      <Flex as="label" align="center" gap={2}>
        <Switch
          checked={props.decorative}
          disabled={props.disabled}
          onChange={(event) => props.onDecorativeChange(event.currentTarget.checked)}
        />
        <Text size={1} muted>
          Decorative
        </Text>
      </Flex>
    </Flex>
  )
}

/** One input per language, with the language code in front */
export function AltTextInputs(props: {
  languages: AltTextLanguage[]
  inputProps: (language: AltTextLanguage) => ComponentProps<typeof TextInput>
}) {
  const hasLanguages = useAltTextConfig().languages.length > 1

  return (
    <Stack gap={2}>
      {props.languages.map((language) => {
        const inputProps = props.inputProps(language)
        // A new saved value remounts an uncontrolled input
        const key = `${language.id}:${String(inputProps.defaultValue ?? '')}`
        return (
          <Flex key={key} align="center" gap={3}>
            {hasLanguages && (
              <Box title={language.title} style={{width: '2em', flex: 'none'}}>
                <Text size={1} muted weight="medium">
                  {language.id.toUpperCase()}
                </Text>
              </Box>
            )}
            <Box flex={1}>
              <TextInput
                fontSize={1}
                placeholder="Describe what the image shows"
                aria-label={hasLanguages ? `Alt text, ${language.title}` : 'Alt text'}
                {...inputProps}
              />
            </Box>
          </Flex>
        )
      })}
    </Stack>
  )
}
