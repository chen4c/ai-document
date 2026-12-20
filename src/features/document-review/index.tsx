import { useEffect, useRef, useState } from 'react'
import { message, type InputRef } from 'antd'
import './index.scss'
import { AppHeader } from './components/AppHeader'
import { DocumentEditor } from './components/DocumentEditor'
import { RevisionPanel } from './components/RevisionPanel'
import { TableOfContents } from './components/TableOfContents'
import { revisions } from './mock/document-data'
import { setDocumentAnchor, useDocumentEditor } from '@/hooks/useDocumentEditor'

export function DocumentReview() {
  const [activeAnchor, setActiveAnchor] = useState('notice')
  const editorPaneRef = useRef<HTMLDivElement>(null)
  const revisionSearchRef = useRef<InputRef>(null)
  const [messageApi, contextHolder] = message.useMessage()
  const editor = useDocumentEditor()

  useEffect(() => {
    const pane = editorPaneRef.current
    if (!pane || !editor) return

    setDocumentAnchor(editor, activeAnchor)
    const frame = window.requestAnimationFrame(() => {
      pane.querySelector<HTMLElement>(`[data-anchor="${activeAnchor}"]`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [activeAnchor, editor])

  return (
    <div className="review-app">
      {contextHolder}
      <AppHeader
        onSaveDraft={() => messageApi.success('草稿已保存')}
        onSubmitReview={() => messageApi.success('已提交至审核流程')}
      />
      <main className="review-layout">
        <TableOfContents activeAnchor={activeAnchor} onPinpoint={setActiveAnchor} />
        <DocumentEditor
          editor={editor}
          editorPaneRef={editorPaneRef}
          onSearchRevisions={() => revisionSearchRef.current?.focus()}
        />
        <RevisionPanel
          activeAnchor={activeAnchor}
          onPinpoint={setActiveAnchor}
          revisions={revisions}
          searchRef={revisionSearchRef}
        />
      </main>
    </div>
  )
}
