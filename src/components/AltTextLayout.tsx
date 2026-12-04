import type {LayoutProps} from 'sanity'

import {AltTextContext, type AltTextConfig} from '../lib/altText'

/** Gives the whole Studio the alt text options */
export function createAltTextLayout(config: AltTextConfig) {
  function AltTextLayout(props: LayoutProps) {
    return (
      <AltTextContext.Provider value={config}>{props.renderDefault(props)}</AltTextContext.Provider>
    )
  }

  return AltTextLayout
}
