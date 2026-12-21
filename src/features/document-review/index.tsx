import { useEffect, useRef, useState } from 'react'
import { message, type InputRef } from 'antd'
import type { ValidationIssue } from '@/types/document-review'
import './index.scss'
import { AppHeader } from './components/AppHeader'
import { DocumentEditor } from './components/DocumentEditor'
import { RevisionPanel } from './components/RevisionPanel'
import { TableOfContents } from './components/TableOfContents'
import { revisions } from './mock/document-data'
import { applyValidationSuggestion, validateDocument } from './utils/document-validation'
import { setDocumentAnchor, useDocumentEditor } from '@/hooks/useDocumentEditor'

export function DocumentReview() {
  const [activeAnchor, setActiveAnchor] = useState('notice')
  const [activePanel, setActivePanel] = useState<'validation' | 'revisions'>('revisions')
  const [tocCollapsed, setTocCollapsed] = useState(false)
  const [revisionCollapsed, setRevisionCollapsed] = useState(false)
  const [hasRunValidation, setHasRunValidation] = useState(false)
  const [validationIssues, setValidationIssues] = useState<ValidationIssue[]>([])
  const [documentRevisions, setDocumentRevisions] = useState(revisions)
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

  const runValidation = () => {
    if (!editor) {
      messageApi.error('编辑器尚未就绪，请稍后重试')
      return
    }

    const issues = validateDocument(editor)
    setValidationIssues(issues)
    setHasRunValidation(true)
    setActivePanel('validation')

    if (issues.length === 0) {
      messageApi.success('校验通过，暂无待处理问题')
    } else {
      messageApi.info(`校验完成，发现 ${issues.length} 项待确认问题`)
    }
  }

  const acceptSuggestion = (issue: ValidationIssue) => {
    if (!editor) {
      messageApi.error('编辑器尚未就绪，无法应用修订')
      return
    }

    if (!applyValidationSuggestion(editor, issue)) {
      messageApi.error('正文内容已变化，建议未能应用；请重新校验')
      return
    }

    setValidationIssues((currentIssues) =>
      currentIssues.map((currentIssue) =>
        currentIssue.id === issue.id ? { ...currentIssue, status: 'accepted' } : currentIssue,
      ),
    )
    setActiveAnchor(issue.anchor)
    setDocumentRevisions((currentRevisions) => [
      {
        id: `ai-${Date.now()}-${issue.id}`,
        anchor: issue.anchor,
        name: 'AI 建议',
        role: 'AI 辅助修订 · 人工确认',
        initials: 'AI',
        color: '#e5e9ff',
        time: `今天 ${new Intl.DateTimeFormat('zh-CN', {
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date())}`,
        type: issue.action.type === 'set-alignment' ? '格式调整' : '文字调整',
        title: issue.title,
        detail: issue.suggestion,
      },
      ...currentRevisions,
    ])
    messageApi.success('建议已采纳并写入修订记录')
  }

  const rejectSuggestion = (issue: ValidationIssue) => {
    setValidationIssues((currentIssues) =>
      currentIssues.map((currentIssue) =>
        currentIssue.id === issue.id ? { ...currentIssue, status: 'rejected' } : currentIssue,
      ),
    )
    messageApi.info('已驳回该建议，正文未修改')
  }

  return (
    <div className="review-app">
      {contextHolder}
      <AppHeader
        onSaveDraft={() => messageApi.success('草稿已保存')}
        onSubmitReview={() => messageApi.success('已提交至审核流程')}
        onRunValidation={runValidation}
        validationIssueCount={validationIssues.filter((issue) => issue.status === 'pending').length}
      />
      <main
        className={`review-layout${tocCollapsed ? ' toc-collapsed' : ''}${revisionCollapsed ? ' revision-collapsed' : ''}`}
      >
        <TableOfContents
          editor={editor}
          activeAnchor={activeAnchor}
          collapsed={tocCollapsed}
          onPinpoint={setActiveAnchor}
          onToggleCollapse={() => setTocCollapsed((collapsed) => !collapsed)}
        />
        <DocumentEditor
          editor={editor}
          editorPaneRef={editorPaneRef}
          onSearchRevisions={() => revisionSearchRef.current?.focus()}
        />
        <RevisionPanel
          activePanel={activePanel}
          activeAnchor={activeAnchor}
          onPinpoint={setActiveAnchor}
          revisions={documentRevisions}
          searchRef={revisionSearchRef}
          collapsed={revisionCollapsed}
          hasRunValidation={hasRunValidation}
          onAcceptSuggestion={acceptSuggestion}
          onPanelChange={setActivePanel}
          onRejectSuggestion={rejectSuggestion}
          onRunValidation={runValidation}
          onToggleCollapse={() => setRevisionCollapsed((collapsed) => !collapsed)}
          validationIssues={validationIssues}
        />
      </main>
    </div>
  )
}
