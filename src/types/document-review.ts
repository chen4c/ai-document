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
