/**
 * build-bundle.mjs — 从 src/client.js（动态插件版主源码）生成 client.js（静态 bundle 版）。
 *
 * 两者必须保持同一份逻辑：bundle 版只是把 apply 函数体包进
 * `window.__ModuleLoader__.load({ id, factory(require) { ... return { inject, apply(ctx) {...} } } })`，
 * 并把动态沙箱注入的 `styles.insert` 换成本地 DOM 辅助函数 `insertStyle`。
 *
 * 用法：node scripts/build-bundle.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = readFileSync(join(root, 'src/client.js'), 'utf8')

// 提取 apply 函数体（src 结构：return { apply(ctx) { ... } }）
const body = src.slice(src.indexOf('return {'))
const start = body.indexOf('apply(ctx) {')
if (start < 0) throw new Error('apply(ctx) { not found in src/client.js')
let inner = body.slice(start + 'apply(ctx) {'.length)
const tail = inner.lastIndexOf('\n  },\n}')
if (tail < 0) throw new Error('apply tail not found in src/client.js')
let applyBody = inner.slice(0, tail).trim()

// 动态沙箱全局 styles.insert → bundle 本地 insertStyle
applyBody = applyBody.replaceAll('styles.insert(', 'insertStyle(')

// 统一重缩进：src 中函数体是 4 空格基准，bundle 里放到 apply(ctx) { 下（10 空格基准）
const reindent = (text, base) => text
  .split('\n')
  .map((line) => (line.trim() === '' ? '' : ' '.repeat(base) + line.trimStart()))
  .join('\n')
applyBody = reindent(applyBody, 10)

const out = `/**
 * ikun-theme-skin — browser half (client plugin bundle).
 *
 * 由 scripts/build-bundle.mjs 从 src/client.js 生成，请勿手改本文件；
 * 修改请编辑 src/client.js 后重新运行 node scripts/build-bundle.mjs。
 * Loaded through the package's dsh.client declaration (see package.json),
 * using the vendored module loader — the same shape as cyber-particle and the
 * shipped ui-* packages. The factory returns the cordis plugin object; the
 * window guard keeps node-side (host boot) evaluation safe.
 */
if (typeof window !== 'undefined' && typeof window.__ModuleLoader__ !== 'undefined') {
  window.__ModuleLoader__.load({
    id: 'ikun-theme-skin',
    factory(require) {
      const React = require('react')

      /** Inject a stylesheet and return a disposer (replaces the dynamic runner's styles builtin). */
      function insertStyle(css) {
        const el = document.createElement('style')
        el.type = 'text/css'
        el.textContent = css
        document.head.appendChild(el)
        return () => { if (el.parentNode) el.parentNode.removeChild(el) }
      }

      return {
        inject: ['slots', 'theme', 'timer'],
        apply(ctx) {
${applyBody}
        },
      }
    },
  })
}
`

writeFileSync(join(root, 'client.js'), out)
console.log('client.js regenerated from src/client.js')
