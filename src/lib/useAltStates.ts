import {useEffect, useState} from 'react'
import {useDocumentStore} from 'sanity'

import type {AltTexts} from './altText'
import {ALT_STATES, API_VERSION} from './queries'

export interface AltState extends AltTexts {
  _id: string
  decorative: boolean
}

/** Alt text state of these image assets, kept live */
export function useAltStates(assetIds: string[]): AltState[] | undefined {
  const documentStore = useDocumentStore()
  const key = [...new Set(assetIds)].sort().join(',')
  const [result, setResult] = useState<{key: string; states: AltState[]}>()

  useEffect(() => {
    if (!key) return undefined
    const subscription = documentStore
      .listenQuery(
        {fetch: ALT_STATES, listen: '*[_id in $ids]'},
        {ids: key.split(',')},
        {apiVersion: API_VERSION},
      )
      .subscribe((states: AltState[]) => setResult({key, states}))
    return () => subscription.unsubscribe()
  }, [documentStore, key])

  if (!key) return []
  return result?.key === key ? result.states : undefined
}

/** `_id`s of every image asset a document uses, in any field or Portable Text */
export function imageAssetIds(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(imageAssetIds)
  if (!value || typeof value !== 'object') return []

  const {asset} = value as {asset?: {_ref?: unknown}}
  const ownId =
    typeof asset?._ref === 'string' && asset._ref.startsWith('image-') ? [asset._ref] : []
  return [...ownId, ...Object.values(value).flatMap(imageAssetIds)]
}
