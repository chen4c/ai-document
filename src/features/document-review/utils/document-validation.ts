import type { Editor } from '@tiptap/core'
import type { ValidationIssue } from '@/types/document-review'

interface AnchoredNode {
  node: Editor['state']['doc']
  position: number
}

function findAnchoredNode(editor: Editor, anchor: string): AnchoredNode | null {
  let result: AnchoredNode | null = null

  editor.state.doc.descendants((node, position) => {
    if (node.attrs.anchorId === anchor) {
      result = { node, position }
      return false
    }

    return true
  })

  return result
}

export function validateDocument(editor: Editor): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const scopeHeading = findAnchoredNode(editor, 'scope')
  const scopeParagraph = findAnchoredNode(editor, 'scope-paragraph')
  const serviceParagraph = findAnchoredNode(editor, 'service-paragraph')

  if (scopeHeading?.node.textContent === '二、适用范围') {
    issues.push({
      id: 'scope-heading',
      anchor: 'scope',
      category: '目录结构',
      severity: '低',
      title: '适用范围标题可进一步明确',
      detail: '章节内容涉及适用对象，建议在标题中明确体现，便于目录浏览和结构识别。',
      suggestion: '将标题调整为“二、适用范围及对象”。',
      originalText: '二、适用范围',
      suggestedText: '二、适用范围及对象',
      action: {
        type: 'replace-text',
        originalText: '二、适用范围',
        suggestedText: '二、适用范围及对象',
      },
      status: 'pending',
    })
  }

  if (scopeParagraph && scopeParagraph.node.attrs.textAlign !== 'justify') {
    issues.push({
      id: 'scope-alignment',
      anchor: 'scope-paragraph',
      category: '排版格式',
      severity: '低',
      title: '正文段落未设置两端对齐',
      detail: '该段当前使用默认对齐方式，与正文排版规范不一致。',
      suggestion: '将该段设置为两端对齐，不改动段落文字。',
      originalText: '默认对齐',
      suggestedText: '两端对齐',
      action: { type: 'set-alignment', alignment: 'justify' },
      status: 'pending',
    })
  }

  if (serviceParagraph?.node.textContent.includes('线上政策咨询和操作辅导服务')) {
    issues.push({
      id: 'service-wording',
      anchor: 'service-paragraph',
      category: '业务内容',
      severity: '中',
      title: '并列服务项目表述可优化',
      detail: '这里列举了两项并列服务，建议统一并列标点；请结合实际业务口径确认。',
      suggestion: '将“线上政策咨询和操作辅导服务”改为“线上政策咨询、操作辅导服务”。',
      originalText: '线上政策咨询和操作辅导服务',
      suggestedText: '线上政策咨询、操作辅导服务',
      action: {
        type: 'replace-text',
        originalText: '线上政策咨询和操作辅导服务',
        suggestedText: '线上政策咨询、操作辅导服务',
      },
      status: 'pending',
    })
  }

  return issues
}

export function applyValidationSuggestion(editor: Editor, issue: ValidationIssue): boolean {
  const anchoredNode = findAnchoredNode(editor, issue.anchor)
  if (!anchoredNode) return false

  if (issue.action.type === 'set-alignment') {
    const from = anchoredNode.position + 1
    const to = anchoredNode.position + anchoredNode.node.nodeSize - 1

    if (to < from) return false

    return editor
      .chain()
      .focus()
      .setTextSelection({ from, to })
      .setTextAlign(issue.action.alignment)
      .run()
  }

  const replacement = issue.action
  let textRange: { from: number; to: number } | null = null
  anchoredNode.node.descendants((node, position) => {
    if (!node.isText || typeof node.text !== 'string') return true

    const textOffset = node.text.indexOf(replacement.originalText)
    if (textOffset < 0) return true

    const from = anchoredNode.position + 1 + position + textOffset
    textRange = { from, to: from + replacement.originalText.length }
    return false
  })

  if (!textRange) return false

  const { from, to } = textRange
  editor.view.dispatch(
    editor.state.tr.insertText(replacement.suggestedText, from, to),
  )
  return true
}
