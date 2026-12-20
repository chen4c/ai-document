import { Extension, type Editor } from '@tiptap/core'
import { Highlight } from '@tiptap/extension-highlight'
import { Subscript } from '@tiptap/extension-subscript'
import { Superscript } from '@tiptap/extension-superscript'
import { TextAlign } from '@tiptap/extension-text-align'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'
import { useEditor } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { initialContent } from '@/features/document-review/mock/document-data'

const anchorPluginKey = new PluginKey<string>('documentAnchor')

const anchorExtension = Extension.create({
  name: 'documentAnchor',
  addGlobalAttributes() {
    return [
      {
        types: ['heading', 'paragraph'],
        attributes: {
          anchorId: {
            default: null,
            parseHTML: (element: HTMLElement) => element.getAttribute('data-anchor'),
            renderHTML: (attributes: { anchorId?: string | null }) =>
              attributes.anchorId ? { 'data-anchor': attributes.anchorId } : {},
          },
        },
      },
    ]
  },
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: anchorPluginKey,
        state: {
          init: () => 'notice',
          apply: (transaction, activeAnchor: string) =>
            transaction.getMeta('documentAnchor') ?? activeAnchor,
        },
        props: {
          decorations: (state) => {
            const activeAnchor = anchorPluginKey.getState(state)
            if (!activeAnchor) return null
            const decorations: Decoration[] = []
            state.doc.descendants((node, position) => {
              if (node.attrs.anchorId === activeAnchor) {
                decorations.push(
                  Decoration.node(position, position + node.nodeSize, { class: 'is-pinned' }),
                )
              }
            })
            return DecorationSet.create(state.doc, decorations)
          },
        },
      }),
    ]
  },
})

export function setDocumentAnchor(editor: Editor, anchor: string) {
  editor.view.dispatch(editor.state.tr.setMeta(anchorPluginKey, anchor))
}

export function useDocumentEditor() {
  return useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ link: { openOnClick: false } }),
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Subscript,
      Superscript,
      anchorExtension,
    ],
    content: initialContent,
    editorProps: {
      attributes: {
        class: 'review-editor',
        'aria-label': '税务公文正文',
      },
    },
  })
}
