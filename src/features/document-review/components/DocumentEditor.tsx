import { useState, type FormEvent, type RefObject } from 'react'
import type { Editor } from '@tiptap/core'
import { Button, Input, Popover, Select, Tooltip } from 'antd'
import { EditorContent, useEditorState } from '@tiptap/react'
import { Icon } from './Icon'

type TextStyle = 'paragraph' | 'heading-1' | 'heading-2' | 'heading-3'
type TextAlignment = 'left' | 'center' | 'right' | 'justify'

const alignmentLabels: Record<TextAlignment, string> = {
  left: '左对齐',
  center: '居中对齐',
  right: '右对齐',
  justify: '两端对齐',
}

interface DocumentEditorProps {
  editor: Editor | null
  editorPaneRef: RefObject<HTMLDivElement | null>
  onSearchRevisions: () => void
}

export function DocumentEditor({ editor, editorPaneRef, onSearchRevisions }: DocumentEditorProps) {
  const [linkOpen, setLinkOpen] = useState(false)
  const [linkUrl, setLinkUrl] = useState('')
  const formatting = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => {
      if (!currentEditor) return null

      const textStyle: TextStyle = currentEditor.isActive('heading', { level: 1 })
        ? 'heading-1'
        : currentEditor.isActive('heading', { level: 2 })
          ? 'heading-2'
          : currentEditor.isActive('heading', { level: 3 })
            ? 'heading-3'
            : 'paragraph'
      const textAlignment = (['left', 'center', 'right', 'justify'] as const).find(
        (alignment) => currentEditor.isActive({ textAlign: alignment }),
      ) ?? 'left'

      return {
        textStyle,
        textAlignment,
        bold: currentEditor.isActive('bold'),
        italic: currentEditor.isActive('italic'),
        underline: currentEditor.isActive('underline'),
        strike: currentEditor.isActive('strike'),
        highlight: currentEditor.isActive('highlight'),
        bulletList: currentEditor.isActive('bulletList'),
        orderedList: currentEditor.isActive('orderedList'),
        blockquote: currentEditor.isActive('blockquote'),
        superscript: currentEditor.isActive('superscript'),
        subscript: currentEditor.isActive('subscript'),
        link: currentEditor.isActive('link'),
        characterCount: currentEditor.getText().replace(/\s/g, '').length,
      }
    },
  })

  const applyTextStyle = (style: TextStyle) => {
    if (!editor) return

    if (style === 'paragraph') {
      editor.chain().focus().setParagraph().run()
      return
    }

    const level = style === 'heading-1' ? 1 : style === 'heading-2' ? 2 : 3
    editor.chain().focus().setHeading({ level }).run()
  }

  const applyLink = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!editor || !linkUrl.trim()) return

    editor.chain().focus().extendMarkRange('link').setLink({ href: linkUrl.trim() }).run()
    setLinkOpen(false)
  }

  return (
    <section className="editor-column" aria-label="文档编辑器">
      <div className="editor-toolbar">
        <div className="toolbar-tools" role="group" aria-label="文本格式">
          <Tooltip title="撤销">
            <Button type="text" aria-label="撤销" disabled={!editor?.can().undo()} icon={<Icon name="undo" />} onClick={() => editor?.chain().focus().undo().run()} />
          </Tooltip>
          <Tooltip title="重做">
            <Button type="text" aria-label="重做" disabled={!editor?.can().redo()} icon={<Icon name="redo" />} onClick={() => editor?.chain().focus().redo().run()} />
          </Tooltip>
          <span className="toolbar-divider" />
          <Select
            aria-label="段落样式"
            className="toolbar-select style-select"
            value={formatting?.textStyle ?? 'paragraph'}
            options={[
              { label: '正文', value: 'paragraph' },
              { label: '标题 1', value: 'heading-1' },
              { label: '标题 2', value: 'heading-2' },
              { label: '标题 3', value: 'heading-3' },
            ]}
            onChange={applyTextStyle}
            disabled={!editor}
          />
          <span className="toolbar-divider" />
          <Tooltip title="加粗">
            <Button type="text" className={formatting?.bold ? 'format-active' : ''} aria-label="加粗" icon={<Icon name="bold" />} onClick={() => editor?.chain().focus().toggleBold().run()} />
          </Tooltip>
          <Tooltip title="斜体">
            <Button type="text" className={formatting?.italic ? 'format-active' : ''} aria-label="斜体" icon={<Icon name="italic" />} onClick={() => editor?.chain().focus().toggleItalic().run()} />
          </Tooltip>
          <Tooltip title="下划线">
            <Button type="text" className={formatting?.underline ? 'format-active' : ''} aria-label="下划线" icon={<Icon name="underline" />} onClick={() => editor?.chain().focus().toggleUnderline().run()} />
          </Tooltip>
          <Tooltip title="删除线">
            <Button type="text" className={formatting?.strike ? 'format-active' : ''} aria-label="删除线" icon={<Icon name="strike" />} onClick={() => editor?.chain().focus().toggleStrike().run()} />
          </Tooltip>
          <Tooltip title="高亮">
            <Button type="text" className={formatting?.highlight ? 'format-active' : ''} aria-label="高亮" icon={<Icon name="highlight" />} onClick={() => editor?.chain().focus().toggleHighlight().run()} />
          </Tooltip>
          <span className="toolbar-divider" />
          {(['left', 'center', 'right', 'justify'] as const).map((alignment) => (
            <Tooltip key={alignment} title={alignmentLabels[alignment]}>
              <Button
                type="text"
                className={formatting?.textAlignment === alignment ? 'format-active' : ''}
                aria-label={alignmentLabels[alignment]}
                icon={<Icon name={`align-${alignment}`} />}
                onClick={() => editor?.chain().focus().setTextAlign(alignment).run()}
              />
            </Tooltip>
          ))}
          <span className="toolbar-divider" />
          <Tooltip title="项目符号列表">
            <Button type="text" className={formatting?.bulletList ? 'format-active' : ''} aria-label="项目符号列表" icon={<Icon name="list" />} onClick={() => editor?.chain().focus().toggleBulletList().run()} />
          </Tooltip>
          <Tooltip title="编号列表">
            <Button type="text" className={formatting?.orderedList ? 'format-active' : ''} aria-label="编号列表" icon={<Icon name="ordered-list" />} onClick={() => editor?.chain().focus().toggleOrderedList().run()} />
          </Tooltip>
          <Tooltip title="引用">
            <Button type="text" className={formatting?.blockquote ? 'format-active' : ''} aria-label="引用" icon={<Icon name="quote" />} onClick={() => editor?.chain().focus().toggleBlockquote().run()} />
          </Tooltip>
          <Tooltip title="上标">
            <Button type="text" className={formatting?.superscript ? 'format-active' : ''} aria-label="上标" icon={<Icon name="superscript" />} onClick={() => editor?.chain().focus().toggleSuperscript().run()} />
          </Tooltip>
          <Tooltip title="下标">
            <Button type="text" className={formatting?.subscript ? 'format-active' : ''} aria-label="下标" icon={<Icon name="subscript" />} onClick={() => editor?.chain().focus().toggleSubscript().run()} />
          </Tooltip>
          <span className="toolbar-divider" />
          <Popover
            open={linkOpen}
            onOpenChange={(open) => {
              if (open) setLinkUrl(editor?.getAttributes('link').href ?? '')
              setLinkOpen(open)
            }}
            title="插入链接"
            content={
              <form className="link-popover" onSubmit={applyLink}>
                <Input
                  type="url"
                  aria-label="链接地址"
                  placeholder="https://example.com"
                  value={linkUrl}
                  onChange={(event) => setLinkUrl(event.target.value)}
                  required
                />
                <div>
                  {formatting?.link && (
                    <Button
                      type="text"
                      onClick={() => {
                        editor?.chain().focus().extendMarkRange('link').unsetLink().run()
                        setLinkOpen(false)
                      }}
                    >
                      移除链接
                    </Button>
                  )}
                  <Button type="primary" htmlType="submit">应用</Button>
                </div>
              </form>
            }
            trigger="click"
            placement="bottomLeft"
          >
            <Button type="text" className={formatting?.link ? 'format-active' : ''} aria-label="插入链接" icon={<Icon name="link" />} />
          </Popover>
          <Tooltip title="插入分隔线">
            <Button type="text" aria-label="插入分隔线" icon={<Icon name="horizontal-rule" />} onClick={() => editor?.chain().focus().setHorizontalRule().run()} />
          </Tooltip>
          <span className="toolbar-divider" />
          <Tooltip title="清除格式">
            <Button type="text" aria-label="清除格式" icon={<Icon name="clear-format" />} onClick={() => editor?.chain().focus().unsetAllMarks().clearNodes().run()} />
          </Tooltip>
        </div>
        <div className="toolbar-actions">
          <span className="editor-mode"><span />自动保存已开启</span>
        <Tooltip title="搜索修订"><Button type="text" aria-label="搜索修订" icon={<Icon name="search" />} onClick={onSearchRevisions} /></Tooltip>
        </div>
      </div>
      <div className="document-scroll" ref={editorPaneRef}>
        <div className="paper">
          <div className="paper-kicker"><span>国家税务总局办公厅</span><span>政策文件 · 征求意见稿</span></div>
          <EditorContent editor={editor} />
          <div className="paper-end"><span>— 正 文 完 —</span></div>
        </div>
      </div>
      <footer className="editor-footer">
        <span>共 {formatting?.characterCount ?? 0} 字</span><span className="footer-dot" /><span>第 1 / 3 页</span>
        <span className="footer-spacer" /><span className="keyboard-hint">提示：点击右侧修订记录可快速定位 <kbd>⌘</kbd><kbd>F</kbd></span>
      </footer>
    </section>
  )
}
