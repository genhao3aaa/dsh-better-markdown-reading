#!/usr/bin/env node
import { build, context } from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const libDir = path.join(root, 'lib')
fs.mkdirSync(libDir, { recursive: true })
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const css = fs.readFileSync(path.join(root, 'src/client/styles.css'), 'utf8')

const hostOptions = {
  entryPoints: [path.join(root, 'src/index.js')],
  outfile: path.join(libDir, 'index.js'),
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: ['node20'],
  legalComments: 'none',
  logLevel: 'info',
}

const clientOptions = {
  entryPoints: [path.join(root, 'src/client/index.jsx')],
  outfile: path.join(libDir, 'client.js'),
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['chrome120'],
  jsx: 'automatic',
  legalComments: 'none',
  logLevel: 'info',
  define: { 'process.env.NODE_ENV': '"production"' },
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    '@deepseek-ai/cordis',
    '@deepseek-ai/dsh-client-store',
    '@deepseek-ai/dsh-client-ui-primitives',
    '@deepseek-ai/dsh-client-ui-primitives/client',
  ],
}

function wrapClient(code) {
  return [
    '/* Better Markdown Reading — generated browser bundle. Edit src/client and run npm run build. */',
    'window.__ModuleLoader__.load({',
    `  id: ${JSON.stringify(pkg.name)},`,
    '  factory: (require) => {',
    '    var module = { exports: {} };',
    '    var exports = module.exports;',
    '    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });',
    code,
    '    return module.exports;',
    '  },',
    '  meta: () => ({',
    '    stylesheets: {',
    '      "src/client/styles.css": {',
    `        text: () => ${JSON.stringify(css)}`,
    '      }',
    '    }',
    '  })',
    '});',
    '',
  ].join('\n')
}

async function buildClient() {
  const result = await build(clientOptions)
  const code = result.outputFiles[0].text
  const wrapped = wrapClient(code)
  fs.writeFileSync(path.join(libDir, 'client.js'), wrapped, 'utf8')
  console.log(`[build] lib/client.js  ${(wrapped.length / 1024).toFixed(1)} KiB`)
}

async function buildOnce() {
  await build(hostOptions)
  console.log('[build] lib/index.js')
  await buildClient()
}

async function watch() {
  const hostCtx = await context(hostOptions)
  await hostCtx.watch()
  const clientCtx = await context({ ...clientOptions, plugins: [{
    name: 'bmr-write-wrapped-client',
    setup(buildApi) {
      buildApi.onEnd(async result => {
        if (result.errors.length > 0 || !result.outputFiles?.[0]) return
        const wrapped = wrapClient(result.outputFiles[0].text)
        fs.writeFileSync(path.join(libDir, 'client.js'), wrapped, 'utf8')
        console.log(`[watch] lib/client.js  ${(wrapped.length / 1024).toFixed(1)} KiB`)
      })
    },
  }] })
  await clientCtx.watch()
  console.log('[watch] waiting for changes under src/ …')
}

if (process.argv.includes('--watch')) await watch()
else await buildOnce()
