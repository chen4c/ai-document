export interface DocumentSection {
  id: string
  title: string
  level: 0 | 1
}

export interface Revision {
  id: string
  anchor: string
  name: string
  role: string
  initials: string
  color: string
  time: string
  type: '文字调整' | '新增内容' | '意见建议' | '格式调整'
  title: string
  detail: string
}

export type ValidationCategory = '目录结构' | '排版格式' | '业务内容'
export type ValidationSeverity = '高' | '中' | '低'
export type ValidationStatus = 'pending' | 'accepted' | 'rejected'
export type TextAlignment = 'left' | 'center' | 'right' | 'justify'

export interface ValidationIssue {
  id: string
  anchor: string
  category: ValidationCategory
  severity: ValidationSeverity
  title: string
  detail: string
  suggestion: string
  originalText: string
  suggestedText: string
  action:
    | { type: 'replace-text'; originalText: string; suggestedText: string }
    | { type: 'set-alignment'; alignment: TextAlignment }
  status: ValidationStatus
}
