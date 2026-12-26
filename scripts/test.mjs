import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

for (const entry of ['vesper-design-system', 'vesper-design-system/compact']) {
  test(entry, async () => {
    const { DesignSystemProvider, Button, TextInput, Icon } = await import(entry);
    for (const theme of ['Light', 'Dark']) {
      const html = renderToStaticMarkup(h(DesignSystemProvider, { theme },
        h(TextInput, { label: 'Project name' }),
        h(Button, null, h(Icon, { name: 'Check' }), 'Save changes')));
      for (const value of ['data-lumina-theme="' + theme + '"', 'Project name', '<svg', 'Save changes']) {
        assert.ok(html.includes(value), value);
      }
    }
  });
}
test('styles include local Inter fonts', () => {
  const css = readFileSync('dist/styles.css', 'utf8');
  const fonts = css.match(/fonts\/inter-[\w-]+\.woff2/g);
  assert.ok(fonts?.length);
  for (const font of fonts) assert.ok(existsSync(resolve('dist', font)));
});
