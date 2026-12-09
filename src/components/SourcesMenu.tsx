import {ChevronDownIcon} from '@sanity/icons/ChevronDown'
import {Button} from '@sanity/ui'
import {Menu, MenuButton, MenuItem} from '@sanity/ui/menu'
import {useMemo} from 'react'
import {useWorkspace, type AssetSource} from 'sanity'
import {useTranslation} from 'sanity/i18n'

/** An asset source to import from, and which kind of asset it gives */
export interface ImportSource {
  source: AssetSource
  assetType: 'image' | 'file'
  title: string
}

// This library itself, and Sanity's own "Uploaded images/files" browsers, which only show what's already here
const SKIPPED = new Set(['better-media', 'sanity-default'])

/**
 * The asset sources the Studio has set up for image and file fields (Unsplash and the like), so the library can
 * import from them too. Taken after the Studio's own `form.*.assetSources` filters, so a source a project has
 * turned off doesn't appear
 */
export function useImportSources(): ImportSource[] {
  const {form} = useWorkspace()
  const {t} = useTranslation()

  return useMemo(() => {
    const seen = new Set<string>()
    const list: ImportSource[] = []
    const add = (sources: AssetSource[], assetType: 'image' | 'file') => {
      for (const source of sources) {
        if (SKIPPED.has(source.name) || seen.has(source.name)) continue
        seen.add(source.name)
        // oxlint-disable-next-line no-deprecated -- `title` is how third-party sources still name themselves
        const title = (source.i18nKey ? t(source.i18nKey) : source.title) || source.name
        list.push({source, assetType, title})
      }
    }
    add(form.image.assetSources, 'image')
    add(form.file.assetSources, 'file')
    return list
  }, [form.file.assetSources, form.image.assetSources, t])
}

/** "Unsplash" as a button for one source, or "Add from" with a menu for several */
export function SourcesMenu({
  sources,
  onPick,
}: {
  sources: ImportSource[]
  onPick: (source: ImportSource) => void
}) {
  if (!sources.length) return null

  if (sources.length === 1) {
    const [only] = sources
    return (
      <Button
        mode="ghost"
        fontSize={1}
        icon={only.source.icon}
        text={only.title}
        title={`Add from ${only.title}`}
        onClick={() => onPick(only)}
      />
    )
  }

  return (
    <MenuButton
      id="media-import-sources"
      button={<Button mode="ghost" fontSize={1} text="Add from" iconRight={ChevronDownIcon} />}
      menu={
        <Menu>
          {sources.map((item) => (
            <MenuItem
              key={item.source.name}
              icon={item.source.icon}
              text={item.title}
              onClick={() => onPick(item)}
            />
          ))}
        </Menu>
      }
      popover={{portal: true, placement: 'bottom-end'}}
    />
  )
}
