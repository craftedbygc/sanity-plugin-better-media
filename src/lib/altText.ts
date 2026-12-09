import {createContext, useContext} from 'react'

import type {AltTextLevel, MediaAsset} from '../types'
import {hasNoAlt} from './format'

/** @public */
export interface AltTextLanguage {
  id: string
  title: string
}

export interface AltTextConfig {
  /** `false` hides all alt text checks */
  level: AltTextLevel | false
  languages: AltTextLanguage[]
  /** Document field with its language */
  languageField?: string
}

/** Alt text of one asset, by language */
export interface AltTexts {
  altText?: string
  translations?: Record<string, string>
}

export const SINGLE_LANGUAGE: AltTextLanguage[] = [{id: 'default', title: 'Alt text'}]

export const AltTextContext = createContext<AltTextConfig>({
  level: 'warning',
  languages: SINGLE_LANGUAGE,
})

export const useAltTextConfig = () => useContext(AltTextContext)

/** The first language is Sanity's own `altText` */
export const altTextPath = (languages: AltTextLanguage[], id: string) =>
  id === languages[0].id ? 'altText' : `opt.media.altText.${id}`

export const altTextIn = (languages: AltTextLanguage[], id: string, asset: AltTexts) =>
  (id === languages[0].id ? asset.altText : asset.translations?.[id]) ?? ''

export const isAltMissingIn = (
  languages: AltTextLanguage[],
  id: string,
  asset: AltTexts & {decorative: boolean},
) => !asset.decorative && !altTextIn(languages, id, asset).trim()

/** Only the document's language when it has one */
export function languagesFor(config: AltTextConfig, documentLanguage: unknown) {
  const match = config.languages.find((language) => language.id === documentLanguage)
  return config.languageField && match ? [match] : config.languages
}

/** Flags images without alt text, unless alt text checks are off */
export function useHasNoAlt() {
  const {level} = useAltTextConfig()
  return (asset: MediaAsset) => level !== false && hasNoAlt(asset)
}
