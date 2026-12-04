import {Stack, Text} from '@sanity/ui'
import {useToast} from '@sanity/ui/toast'
import {useFormValue, type InputProps, type SchemaType} from 'sanity'

import {
  altTextIn,
  altTextPath,
  isAltMissingIn,
  languagesFor,
  useAltTextConfig,
} from '../lib/altText'
import {setAssetDecorative, updateAssetFields} from '../lib/assets'
import {errorMessage} from '../lib/format'
import {imageAssetIds, useAltStates} from '../lib/useAltStates'
import {useMediaClient} from '../lib/useMediaLibrary'
import {AltTextHeader, AltTextInputs} from './AltTextControls'

const isImageType = (type: SchemaType | undefined): boolean =>
  Boolean(type && (type.name === 'image' || isImageType(type.type)))

/** Adds the asset's alt text under every image field */
export function AltTextInput(props: InputProps) {
  if (!isImageType(props.schemaType)) return props.renderDefault(props)

  const [assetId] = imageAssetIds(props.value)
  return (
    <Stack gap={4}>
      {props.renderDefault(props)}
      {assetId && <AltTextField assetId={assetId} readOnly={Boolean(props.readOnly)} />}
    </Stack>
  )
}

function AltTextField({assetId, readOnly}: {assetId: string; readOnly: boolean}) {
  const client = useMediaClient()
  const toast = useToast()
  const config = useAltTextConfig()
  const documentLanguage = useFormValue(config.languageField ? [config.languageField] : [])
  const [state] = useAltStates([assetId]) ?? []
  if (!state) return null

  const {languages} = config
  const shownLanguages = languagesFor(config, documentLanguage)

  const save = async (change: Promise<void>) => {
    try {
      await change
    } catch (error) {
      toast.push({status: 'error', title: 'Couldn’t save', description: errorMessage(error)})
    }
  }

  return (
    <Stack gap={3}>
      <AltTextHeader
        isMissing={isAltMissingIn(languages, shownLanguages[0].id, state)}
        decorative={state.decorative}
        disabled={readOnly}
        onDecorativeChange={(decorative) => save(setAssetDecorative(client, assetId, decorative))}
      />

      {!state.decorative && (
        <AltTextInputs
          languages={shownLanguages}
          inputProps={(language) => {
            const savedText = altTextIn(languages, language.id, state)
            return {
              defaultValue: savedText,
              readOnly,
              onBlur: (event) => {
                const text = event.currentTarget.value
                if (text.trim() === savedText) return
                const path = altTextPath(languages, language.id)
                void save(updateAssetFields(client, assetId, {[path]: text}))
              },
            }
          }}
        />
      )}

      <Text size={1} muted>
        {state.decorative
          ? 'Hidden from screen readers and search engines.'
          : 'Shared by every use of this image.'}
      </Text>
    </Stack>
  )
}
