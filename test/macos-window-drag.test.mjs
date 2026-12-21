import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const client = readFileSync(new URL('../lib/client.js', import.meta.url), 'utf8')

// DSH's macOS base CSS marks every body child outside #root as no-drag. The
// fixed wallpaper sits outside #root, so it must explicitly opt out again.
assert.match(
  client,
  /html\[data-platform="darwin"\] body > #dsh-we-bg\{-webkit-app-region:initial !important\}/,
  'the fixed wallpaper layer must opt out of macOS no-drag window regions',
)
assert.match(client, /bgEl\.inert = true/, 'the wallpaper layer must be inert')
assert.match(client, /bgEl\.setAttribute\('aria-hidden', 'true'\)/, 'the wallpaper layer must be hidden from assistive tech')
assert.match(client, /querySelectorAll\('#' \+ id\)[\s\S]*?stale\.remove\(\)/, 'reloading the plugin must remove all duplicate body portals')

console.log('macOS wallpaper window-drag regression passed')
