# Vesper Design System

React components, design tokens, Stylokit icons and Inter typography for light and dark interfaces. Includes TypeScript declarations and local fonts.

## Use in a React app

Use React 18 or later with a bundler that supports CSS imports. Install the tagged release directly from GitHub.

```sh
npm install https://github.com/dmytri-ivanov-stylokit/vesper-design-system/archive/refs/tags/v0.12.5.tar.gz
```

Import the stylesheet once and wrap your app in the provider.

```jsx
import { useState } from 'react'
import { DesignSystemProvider, Button, TextInput } from 'vesper-design-system'
import 'vesper-design-system/styles.css'

export default function App() {
  const [name, setName] = useState('')
  return (
    <DesignSystemProvider theme="Light">
      <div style={{ display: 'grid', gap: 16, maxWidth: 360 }}>
        <TextInput label="Project name" value={name} onValueChange={setName} />
        <Button disabled={!name.trim()} onClick={() => setName('')}>
          Clear name
        </Button>
      </div>
    </DesignSystemProvider>
  )
}
```

Set `theme="Dark"` to switch themes. Use `vesper-design-system/compact` for a smaller icon set. Import all components from the same entry point so they share the provider.

## Reference

- [Component props and exports](src/index.d.ts)
- [Color tokens](assets/color-tokens.json)
- [Layout patterns](assets/layout-patterns.json)
- [Interaction tokens](assets/behavior-tokens.json)

## Build from source

Use Node.js 22 or later. Run `npm install`, `npm run build` and `npm test`. The build writes both component bundles and styles to `dist`. Prebuilt files are included for direct installation.

## License

[MIT](LICENSE). Bundled [Stylokit icons](dist/STYLOKIT-LICENSE.txt) use MIT. [Inter](dist/fonts/INTER-LICENSE.txt) uses the SIL Open Font License.
