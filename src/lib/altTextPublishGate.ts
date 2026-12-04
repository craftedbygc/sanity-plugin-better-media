import type {DocumentActionComponent} from 'sanity'

import {isAltMissingIn, languagesFor, useAltTextConfig} from './altText'
import {imageAssetIds, useAltStates} from './useAltStates'

/** Disables the action while an image has no alt text */
export function withAltTextGate(action: DocumentActionComponent): DocumentActionComponent {
  const AltTextGatedAction: DocumentActionComponent = (props) => {
    const description = action(props)
    const config = useAltTextConfig()
    const document = props.version ?? props.draft
    const states = useAltStates(imageAssetIds(document))

    const [required] = languagesFor(config, document?.[config.languageField ?? ''])
    const missing =
      states?.filter((state) => isAltMissingIn(config.languages, required.id, state)).length ?? 0

    if (!description || !missing) return description
    return {
      ...description,
      disabled: true,
      title: `${missing} image${missing === 1 ? '' : 's'} missing alt text`,
    }
  }

  AltTextGatedAction.action = action.action
  AltTextGatedAction.displayName = 'AltTextGatedAction'
  return AltTextGatedAction
}
