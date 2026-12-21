import { Button, Empty, Tag } from 'antd'
import type { ValidationCategory, ValidationIssue } from '@/types/document-review'
import { Icon } from './Icon'

const categories: ValidationCategory[] = ['目录结构', '排版格式', '业务内容']
const categoryClass: Record<ValidationCategory, string> = {
  目录结构: 'structure',
  排版格式: 'format',
  业务内容: 'content',
}
const severityClass = { 高: 'high', 中: 'medium', 低: 'low' } as const

interface DocumentValidationPanelProps {
  collapsed: boolean
  hasRun: boolean
  issues: ValidationIssue[]
  onAccept: (issue: ValidationIssue) => void
  onPinpoint: (anchor: string) => void
  onReject: (issue: ValidationIssue) => void
  onRunValidation: () => void
}

export function DocumentValidationPanel({
  collapsed,
  hasRun,
  issues,
  onAccept,
  onPinpoint,
  onReject,
  onRunValidation,
}: DocumentValidationPanelProps) {
  const pendingCount = issues.filter((issue) => issue.status === 'pending').length

  return (
    <div id="validation-content" className="revision-content validation-content" hidden={collapsed}>
      <div className="validation-intro">
        <p>覆盖文档目录结构、排版格式与业务内容，逐项核对后再提交审核。</p>
        <span>演示规则与建议 · AI 服务接入后可替换</span>
      </div>
      <div className="validation-summary" aria-live="polite">
        <strong>{hasRun ? `${pendingCount} 项待处理` : '尚未校验'}</strong>
        <span>{hasRun ? `共发现 ${issues.length} 项问题` : '点击下方按钮开始检查文档'}</span>
      </div>
      <div className="validation-categories" aria-label="校验问题分类">
        {categories.map((category) => {
          const count = issues.filter((issue) => issue.category === category).length
          return (
            <div className="validation-category" key={category}>
              <span>{category}</span>
              <strong>{hasRun ? count : '—'}</strong>
            </div>
          )
        })}
      </div>
      <Button
        type="primary"
        className="run-validation-button"
        icon={<Icon name="sparkles" size={15} />}
        onClick={onRunValidation}
      >
        {hasRun ? '重新校验' : '开始校验并生成建议'}
      </Button>
      <div className="validation-list">
        {!hasRun && (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="运行校验后查看问题与修订建议"
          />
        )}
        {hasRun && issues.length === 0 && (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="校验通过，暂无待处理问题"
          />
        )}
        {issues.map((issue) => (
          <article className={`validation-card is-${issue.status}`} key={issue.id}>
            <div className="validation-card-tags">
              <Tag className={`validation-category-tag category-${categoryClass[issue.category]}`}>
                {issue.category}
              </Tag>
              <Tag className={`validation-severity severity-${severityClass[issue.severity]}`}>
                {issue.severity}优先级
              </Tag>
              {issue.status !== 'pending' && (
                <Tag className="validation-status-tag">
                  {issue.status === 'accepted' ? '已采纳' : '已驳回'}
                </Tag>
              )}
            </div>
            <h3>{issue.title}</h3>
            <p className="validation-detail">{issue.detail}</p>
            <div className="ai-suggestion">
              <strong><Icon name="sparkles" size={13} /> AI 修订建议</strong>
              <p>{issue.suggestion}</p>
              <div className="suggestion-diff">
                <div><span>原内容</span><p>{issue.originalText}</p></div>
                <div><span>建议内容</span><p>{issue.suggestedText}</p></div>
              </div>
            </div>
            <div className="validation-card-actions">
              <Button
                type="link"
                className="validation-locate-button"
                onClick={() => onPinpoint(issue.anchor)}
              >
                <Icon name="comment" size={13} />定位正文
              </Button>
              <span className="validation-actions-spacer" />
              <Button
                size="small"
                disabled={issue.status !== 'pending'}
                onClick={() => onReject(issue)}
              >
                驳回
              </Button>
              <Button
                type="primary"
                size="small"
                disabled={issue.status !== 'pending'}
                onClick={() => onAccept(issue)}
              >
                采纳建议
              </Button>
            </div>
          </article>
        ))}
      </div>
      {hasRun && issues.length > 0 && (
        <div className="validation-footer-note">
          AI 建议不会自动写入正文；采纳前请人工核对业务口径。
        </div>
      )}
    </div>
  )
}
