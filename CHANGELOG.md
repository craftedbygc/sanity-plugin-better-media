# Changelog

All notable changes to this project are documented here. It follows [Semantic Versioning](https://semver.org).

## Unreleased

### Breaking

- Requires Sanity Studio v7 (peer `sanity@^7`), React 19.3, styled-components 6.7 and Node 22.21. Stay on 1.x for Sanity Studio v5.

### Changed

- Uses `@sanity/ui` 4 and `@sanity/icons` 5, the versions Sanity Studio v7 ships with.
- "Used in" previews load Sanity's `Preview` from its private `/lazy` entry, where v7 moved it, only when the list shows.

## 1.1.0

### Added

- Import from the Studio's other asset sources (Unsplash and the like) on the Media page, keeping the source and credit line.

### Fixed

- Clicking another asset while the panel has unsaved edits no longer throws them away; it asks you to save or reset first.
- The README's screenshots on npm. The package now links to its GitHub repository, which npm needs to show images from the README.

## 1.0.0

First release.

- **Media tool**: browse images and files in a grid or list, sorted newest, oldest, by name or largest, with live updates.
- **Search** across file names, titles, alt text and descriptions.
- **Filters**: type, categories (any, all, or none), orientation, file size and upload date, shown as removable chips.
- **Needs attention** views: images missing alt text, and assets nothing uses (drafts and release versions count).
- **Upload** by button or drag and drop, into the category that's showing.
- **Asset panel**: preview, copy URL, download, title, alt text, description, categories, details and where it's used.
- **Replace file** everywhere it's used, carrying over its title, alt text, description and categories.
- **Bulk actions**: add to or remove from categories, and delete, for many assets at once.
- **Categories**: create, rename and delete.
- **Picker** for image and file fields.
- Reads and writes the same data as sanity-plugin-media, so switching needs no migration.
