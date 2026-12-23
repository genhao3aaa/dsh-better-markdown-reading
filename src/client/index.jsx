/** Browser entry for Better Markdown Reading. */
import { LOCALE_NS, READER_ID } from './constants.js'
import { zh, en } from './i18n.js'
import { BetterMarkdownReader } from './reader.jsx'

export const name = 'better-markdown-reading'
export const inject = ['slots', 'locale', 'documentPreviews']

/**
 * Register the reader as an extension-grade Markdown document preview.
 * The extension band wins automatic viewer selection while the original
 * Markdown viewer stays available from the preview's viewer menu.
 * @param ctx - client Cordis context.
 */
export function apply(ctx) {
  ctx.effect(() => ctx.locale.register(LOCALE_NS, { zh, en }), 'better-markdown-reading: copy')
  const t = ctx.locale.bind(LOCALE_NS)
  ctx.effect(() => ctx.documentPreviews.register({
    id: READER_ID,
    extensions: ['md', 'markdown'],
    priority: 'extension',
    title: () => t('viewer.label'),
    loading: 'text-pages',
    wrap: false,
  }), 'better-markdown-reading: preview metadata')
  ctx.effect(() => ctx.slots.inject('sidebar.right.tab.document', () => ctx.slots.register({
    name: 'sidebar.right.tab.document',
    key: READER_ID,
    locale: LOCALE_NS,
  }, BetterMarkdownReader)), 'better-markdown-reading: reader body')
}

export { BetterMarkdownReader }
