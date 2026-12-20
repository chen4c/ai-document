import type { RefObject } from 'react'
import type { Editor } from '@tiptap/core'
import { Button, Tooltip } from 'antd'
import { EditorContent } from '@tiptap/react'
import { Icon } from './Icon'

interface DocumentEditorProps {
  editor: Editor | null
  editorPaneRef: RefObject<HTMLDivElement | null>
  onSearchRevisions: () => void
}

export function DocumentEditor({ editor, editorPaneRef, onSearchRevisions }: DocumentEditorProps) {
  return (
    <section className="editor-column" aria-label="文档编辑器">
      <div className="editor-toolbar">
        <Tooltip title="撤销"><Button type="text" aria-label="撤销" icon={<Icon name="undo" />} onClick={() => editor?.chain().focus().undo().run()} /></Tooltip>
        <Tooltip title="重做"><Button type="text" aria-label="重做" icon={<Icon name="redo" />} onClick={() => editor?.chain().focus().redo().run()} /></Tooltip>
        <span className="toolbar-divider" />
        <Button type="text" className={editor?.isActive('bold') ? 'format-active' : ''} aria-label="加粗" icon={<Icon name="bold" />} onClick={() => editor?.chain().focus().toggleBold().run()} />
        <Button type="text" className={editor?.isActive('italic') ? 'format-active' : ''} aria-label="斜体" icon={<Icon name="italic" />} onClick={() => editor?.chain().focus().toggleItalic().run()} />
        <Button type="text" className={editor?.isActive('bulletList') ? 'format-active' : ''} aria-label="项目符号列表" icon={<Icon name="list" />} onClick={() => editor?.chain().focus().toggleBulletList().run()} />
        <span className="toolbar-divider" />
        <span className="editor-mode"><span />自动保存已开启</span>
        <Tooltip title="搜索修订"><Button type="text" aria-label="搜索修订" icon={<Icon name="search" />} onClick={onSearchRevisions} /></Tooltip>
      </div>
      <div className="document-scroll" ref={editorPaneRef}>
        <div className="paper">
          <div className="paper-kicker"><span>国家税务总局办公厅</span><span>政策文件 · 征求意见稿</span></div>
          <EditorContent editor={editor} />
          <div className="paper-end"><span>— 正 文 完 —</span></div>
        </div>
      </div>
      <footer className="editor-footer">
        <span>共 1,286 字</span><span className="footer-dot" /><span>第 1 / 3 页</span>
        <span className="footer-spacer" /><span className="keyboard-hint">提示：点击右侧修订记录可快速定位 <kbd>⌘</kbd><kbd>F</kbd></span>
      </footer>
    </section>
  )
}
