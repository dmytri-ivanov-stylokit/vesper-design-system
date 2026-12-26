# Vesper Design System

Build React forms, dashboards and settings screens with components that share the same typography, spacing and colors. Vesper includes light and dark themes, TypeScript declarations, 519 Stylokit icons and local Inter fonts.

[Install](#install) ? [Quick start](#quick-start) ? [Components](#components) ? [Theming](#theming) ? [Icons](#icons) ? [Troubleshooting](#troubleshooting) ? [npm](https://www.npmjs.com/package/vesper-design-system)

![A project settings form rendered with Vesper in light and dark themes](https://raw.githubusercontent.com/dmytri-ivanov-stylokit/vesper-design-system/main/docs/themes.png)

## Install

Use an existing React app with React and React DOM 18 or later. Your bundler must support ES modules and CSS imports.

```sh
npm i vesper-design-system
```

Starting from an empty folder? Create a React app first.

```sh
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm i vesper-design-system
npm run dev
```

## Quick start

Paste this into `src/App.jsx`. Edit the project name, switch themes and save. The example keeps the saved name in memory until you reload the page.

```jsx
import { useState } from 'react'
import {
  Button, DesignSystemProvider, Heading, TextInput, Toggle
} from 'vesper-design-system'
import 'vesper-design-system/styles.css'

export default function App() {
  const [dark, setDark] = useState(false)
  const [saved, setSaved] = useState('Atlas')
  const [name, setName] = useState(saved)
  const [message, setMessage] = useState('')

  function save(event) {
    event.preventDefault()
    const next = name.trim()
    if (!next) return
    setName(next)
    setSaved(next)
    setMessage('Changes saved')
  }

  return (
    <DesignSystemProvider theme={dark ? 'Dark' : 'Light'}>
      <form onSubmit={save} style={{
        display: 'grid',
        maxWidth: 400,
        gap: 'var(--vesper-layout-space-group-gap)',
        padding: 'var(--vesper-layout-space-card-padding)',
        color: 'var(--vesper-color-text-text-primary)',
        background: 'var(--vesper-color-background-bg-surface-surface)'
      }}>
        <Heading as="h1" size="2xl">Project settings</Heading>
        <TextInput
          label="Project name"
          icon="Folder"
          required
          value={name}
          onValueChange={value => {
            setName(value)
            setMessage('')
          }}
          error={!name.trim() ? 'Enter a project name.' : undefined}
        />
        <Toggle checked={dark} onCheckedChange={setDark}>Dark mode</Toggle>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--vesper-layout-space-action-gap)' }}>
          <Button type="submit" icon="Check" disabled={!name.trim()}>Save changes</Button>
          <Button variant="secondary" onClick={() => {
            setName(saved)
            setMessage('')
          }}>Reset</Button>
        </div>
        <div role="status" hidden={!message}>{message}</div>
      </form>
    </DesignSystemProvider>
  )
}
```

For a larger app, move the stylesheet import to the root entry file and wrap your routes in one `DesignSystemProvider`. In Next.js App Router, put `'use client'` at the top of the interactive component and import the stylesheet in your root layout.

## Components

| Task | Start with |
| --- | --- |
| Trigger an action | `Button`, `IconButton`, `Dropdown`, `Menu` |
| Collect a value | `TextInput`, `TextArea`, `NumberInput`, `OTPInput`, `FileUploader` |
| Choose options | `Select`, `Combobox`, `MultiSelect`, `Checkbox`, `Radio`, `Toggle` |
| Pick a date or time | `Datepicker`, `TimePicker` |
| Navigate content | `Tabs`, `SegmentedControl`, `Breadcrumb`, `Pagination`, `Step` |
| Show status | `Badge`, `Alert`, `Toast`, `ProgressBar`, `Spinner`, `Skeleton` |
| Reveal more detail | `Accordion`, `Modal`, `Drawer`, `Popover`, `Tooltip` |
| Present data | `Table`, `MetricCard`, `ChartCard`, `Sparkline`, `EmptyState` |
| Structure text | `Heading`, `Body`, `Paragraph`, `Text` |

[Browse all exports and TypeScript props](https://github.com/dmytri-ivanov-stylokit/vesper-design-system/blob/main/src/index.d.ts)

### Buttons

Use one primary action per group. Give icon-only buttons a name that describes the action.

```jsx
import { Button, IconButton } from 'vesper-design-system'

export function Actions({ onSave, onCancel, onDelete, saving }) {
  return (
    <div style={{ display: 'flex', gap: 'var(--vesper-layout-space-action-gap)' }}>
      <Button icon="Check" loading={saving} onClick={onSave}>Save</Button>
      <Button variant="secondary" onClick={onCancel}>Cancel</Button>
      <IconButton icon="Trash" label="Delete draft" tone="critical" onClick={onDelete} />
    </div>
  )
}
```

- **Size** - `sm`, `md` (default), `lg`
- **Tone** - `default`, `info`, `success`, `warning`, `critical`
- **Variant** - `primary`, `secondary`, `tertiary`, `inverse`, `ghost`, `link`, `link-color`, `link-inverse`

### Form events

| Control | State | Callback |
| --- | --- | --- |
| `TextInput`, `TextArea`, `Select` | `value` | `onValueChange={setValue}` receives a string |
| `Checkbox`, `Toggle` | `checked` | `onCheckedChange={setChecked}` receives a boolean |
| `NumberInput` | `value` | `onChange={setNumber}` receives a number or `null` when cleared |

Keep a visible `label` on fields. Use `hint` for instructions and `error` for a specific correction. A Vesper `Button` defaults to `type="button"`. Set `type="submit"` to submit a form.

## Theming

The provider defaults to `theme="Light"` and `corner="Rounded"`. Switch to `theme="Dark"` or `corner="Circular"` at the provider. To change just one group, wrap it in `<RadiusScope radius="lg">` and import `RadiusScope` from the same package.

Use semantic variables inside the provider so custom surfaces follow the active theme.

```css
.project-card {
  display: grid;
  gap: var(--vesper-layout-space-group-gap);
  padding: var(--vesper-layout-space-card-padding);
  color: var(--vesper-color-text-text-primary);
  background: var(--vesper-color-background-bg-surface-surface);
  border: 1px solid var(--vesper-color-border-border);
  border-radius: calc(var(--vesper-radius-lg) * 1px);
}
```

Layout variables include units. Raw spacing and radius values are numbers. For example, `calc(var(--vesper-spacing-4xl) * 1px)` gives 16px.

| Package export | Contents |
| --- | --- |
| [color-tokens.json](https://github.com/dmytri-ivanov-stylokit/vesper-design-system/blob/main/assets/color-tokens.json) | Color scales and semantic roles |
| [layout-patterns.json](https://github.com/dmytri-ivanov-stylokit/vesper-design-system/blob/main/assets/layout-patterns.json) | Spacing rules and responsive patterns |
| [behavior-tokens.json](https://github.com/dmytri-ivanov-stylokit/vesper-design-system/blob/main/assets/behavior-tokens.json) | Motion and layer values |

Import these files by package path, for example `vesper-design-system/color-tokens.json`.

## Icons

The default entry includes the full [Stylokit](https://icons.stylokit.com) collection bundled with Vesper. Use `iconNames` to find the exact, case-sensitive name.

```jsx
import { Icon, iconNames } from 'vesper-design-system'

export function SearchHint() {
  return <Icon name="Search" size={20} title="Search" />
}

console.log(iconNames.filter(name => name.startsWith('Arrow')))
```

Omit `title` for decorative icons beside visible text. For a smaller icon set, change **all** component imports, including the provider, to `vesper-design-system/compact`. Keep the same stylesheet import. Check the compact entry's `iconNames` before using a custom icon.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Components appear unstyled | Import `vesper-design-system/styles.css` once and render the components inside the provider. |
| The page stays light | Pass `"Dark"` with a capital D. Use the surface token on your own page wrapper. |
| An icon is missing | Check spelling and whether the name exists in the selected entry point. |
| Clicking Save does nothing | Set `type="submit"` inside a form or pass an `onClick` handler. |

## Develop locally

Use Node.js 22 or later for the library build.

```sh
git clone https://github.com/dmytri-ivanov-stylokit/vesper-design-system.git
cd vesper-design-system
npm install
npm run build
npm test
```

Edit components in `src/`, styles in `public/` and token data in `assets/`. The build writes both entry points, declarations and styles to `dist/`. Tests check server rendering in both themes and the bundled font paths.

[Report an issue](https://github.com/dmytri-ivanov-stylokit/vesper-design-system/issues) with the package version, React version and a small reproduction.

## License

Vesper and [Stylokit icons](https://github.com/dmytri-ivanov-stylokit/vesper-design-system/blob/main/dist/STYLOKIT-LICENSE.txt) use the [MIT license](https://github.com/dmytri-ivanov-stylokit/vesper-design-system/blob/main/LICENSE). Inter uses the [SIL Open Font License](https://github.com/dmytri-ivanov-stylokit/vesper-design-system/blob/main/dist/fonts/INTER-LICENSE.txt).
