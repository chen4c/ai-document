import { Avatar, Button, Tag, Tooltip } from 'antd'
import { Icon } from './Icon'

interface AppHeaderProps {
  onSaveDraft: () => void
  onSubmitReview: () => void
  onRunValidation: () => void
  validationIssueCount: number
}

export function AppHeader({
  onSaveDraft,
  onSubmitReview,
  onRunValidation,
  validationIssueCount,
}: AppHeaderProps) {
  return (
    <>
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark"><span>税</span></div>
          <div className="brand-copy">
            <strong>税务文档协作平台</strong>
            <span>政策文件 · 协同审阅</span>
          </div>
        </div>
        <div className="header-breadcrumb">
          <span>我的工作台</span><Icon name="chevron" size={13} /><span>文档审阅</span>
        </div>
        <div className="header-actions">
          <Tooltip title="通知"><Button type="text" className="header-icon" icon={<Icon name="bell" />} aria-label="通知" /></Tooltip>
          <span className="header-divider" />
          <Avatar size={32} className="current-user">周</Avatar>
          <div className="user-copy"><strong>周文静</strong><span>政策法规处</span></div>
        </div>
      </header>

      <section className="document-header">
        <div className="document-heading">
          <div className="document-title-row">
            <h1>关于进一步规范税费服务管理工作的通知</h1>
            <Tag className="status-tag">征求意见中</Tag>
          </div>
          <div className="document-meta">
            <span><Icon name="file" size={14} />税总办发〔2026〕18号</span>
            <i />
            <span>起草人：周文静</span>
            <i />
            <span><Icon name="clock" size={14} />最后编辑于 今天 14:36</span>
          </div>
        </div>
        <div className="document-actions">
          <Button icon={<Icon name="share" />}>分享</Button>
          <Button
            className="validation-entry-button"
            icon={<Icon name="sparkles" />}
            onClick={onRunValidation}
          >
            <span className="validation-entry-label">校验与 AI 修订</span>
            {validationIssueCount > 0 && (
              <span className="validation-entry-count">{validationIssueCount}</span>
            )}
          </Button>
          <Button onClick={onSaveDraft}>保存草稿</Button>
          <Button type="primary" onClick={onSubmitReview}>提交审核</Button>
        </div>
      </section>
    </>
  )
}
