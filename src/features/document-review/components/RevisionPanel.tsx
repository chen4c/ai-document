import { useState, type RefObject } from 'react'
import { Avatar, Button, Card, Input, Tag, Tooltip, type InputRef } from 'antd'
import type { Revision, ValidationIssue } from '@/types/document-review'
import { DocumentValidationPanel } from './DocumentValidationPanel'
import { Icon } from './Icon'

interface RevisionPanelProps {
  activePanel: 'validation' | 'revisions'
  activeAnchor: string
  collapsed: boolean
  hasRunValidation: boolean
  onAcceptSuggestion: (issue: ValidationIssue) => void
  onPanelChange: (panel: 'validation' | 'revisions') => void
  onPinpoint: (anchor: string) => void
  onRejectSuggestion: (issue: ValidationIssue) => void
  onRunValidation: () => void
  onToggleCollapse: () => void
  revisions: Revision[]
  searchRef: RefObject<InputRef | null>
  validationIssues: ValidationIssue[]
}

function RevisionCard({
  revision,
  active,
  onPinpoint,
}: {
  revision: Revision
  active: boolean
  onPinpoint: (anchor: string) => void
}) {
  const tagClass =
    revision.type === '新增内容'
      ? 'new'
      : revision.type === '意见建议'
        ? 'suggestion'
        : 'edit'

  return (
    <Card
      className={`revision-card${active ? ' selected' : ''}`}
      onClick={() => onPinpoint(revision.anchor)}
    >
      <div className="revision-card-top">
        <Avatar size={34} style={{ backgroundColor: revision.color, color: '#475569' }}>
          {revision.initials}
        </Avatar>
        <div className="revision-author">
          <strong>{revision.name}</strong>
          <span>{revision.role}</span>
        </div>
        <span className="revision-time">
          {revision.time.replace('今天 ', '')}
        </span>
      </div>
      <Tag className={`revision-tag tag-${tagClass}`}>{revision.type}</Tag>
      <h3>{revision.title}</h3>
      <p>{revision.detail}</p>
      <Button
        type="link"
        className="pinpoint-link"
        onClick={(event) => {
          event.stopPropagation()
          onPinpoint(revision.anchor)
        }}
      >
        <Icon name="comment" size={13} />定位到正文 <Icon name="arrow" size={12} />
      </Button>
    </Card>
  )
}

export function RevisionPanel({
  activePanel,
  activeAnchor,
  collapsed,
  hasRunValidation,
  onAcceptSuggestion,
  onPanelChange,
  onPinpoint,
  onRejectSuggestion,
  onRunValidation,
  onToggleCollapse,
  revisions,
  searchRef,
  validationIssues,
}: RevisionPanelProps) {
  const [searchText, setSearchText] = useState('')
  const pendingValidationCount = validationIssues.filter((issue) => issue.status === 'pending').length
  const visibleRevisions = revisions.filter((revision) =>
    `${revision.title} ${revision.detail} ${revision.name}`.includes(searchText.trim()),
  )
  const todayRevisions = visibleRevisions.filter((revision) => revision.time.startsWith('今天'))
  const yesterdayRevisions = visibleRevisions.filter((revision) => revision.time.startsWith('昨天'))

  return (
    <aside className={`revision-panel${collapsed ? ' is-collapsed' : ''}`}>
      <div className="revision-heading">
        <div>
          <span className="panel-eyebrow">
            {activePanel === 'validation' ? 'VALIDATION · AI ASSISTANT' : 'REVIEW ACTIVITY'}
          </span>
          <h2>
            {activePanel === 'validation' ? '校验与 AI 修订' : '修订记录'}
            <span className="revision-count">
              {activePanel === 'validation' ? pendingValidationCount : revisions.length}
            </span>
          </h2>
        </div>
        <div className="panel-heading-actions">
          <Tooltip title={collapsed ? '展开' : '收起'} placement="left">
            <Button
              type="text"
              className="panel-collapse"
              aria-label={collapsed ? '展开修订记录' : '收起修订记录'}
              aria-expanded={!collapsed}
              aria-controls={activePanel === 'validation' ? 'validation-content' : 'revision-content'}
              icon={<Icon name="menu" />}
              onClick={onToggleCollapse}
            />
          </Tooltip>
        </div>
      </div>
      <div className="review-panel-tabs" role="tablist" aria-label="文档审阅面板">
        <Button
          type="text"
          role="tab"
          aria-selected={activePanel === 'validation'}
          className={activePanel === 'validation' ? 'is-active' : ''}
          onClick={() => onPanelChange('validation')}
        >
          校验与 AI 修订
          {pendingValidationCount > 0 && <span>{pendingValidationCount}</span>}
        </Button>
        <Button
          type="text"
          role="tab"
          aria-selected={activePanel === 'revisions'}
          className={activePanel === 'revisions' ? 'is-active' : ''}
          onClick={() => onPanelChange('revisions')}
        >
          修订记录
        </Button>
      </div>
      {activePanel === 'validation' ? (
        <DocumentValidationPanel
          collapsed={collapsed}
          hasRun={hasRunValidation}
          issues={validationIssues}
          onAccept={onAcceptSuggestion}
          onPinpoint={onPinpoint}
          onReject={onRejectSuggestion}
          onRunValidation={onRunValidation}
        />
      ) : (
        <div id="revision-content" className="revision-content" hidden={collapsed}>
          <div className="revision-summary">
            <div className="summary-avatars">
              <Avatar size={25} className="avatar-blue">王</Avatar>
              <Avatar size={25} className="avatar-purple">李</Avatar>
              <Avatar size={25} className="avatar-peach">陈</Avatar>
              <span>+2</span>
            </div>
            <span><strong>5 位</strong>协作者参与审阅</span>
          </div>
          <Input
            ref={searchRef}
            className="revision-search"
            prefix={<Icon name="search" size={15} />}
            placeholder="搜索修订记录"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            allowClear
          />
          <div className="revision-list">
            <div className="timeline-label"><span>今天</span><span className="timeline-line" /></div>
            {todayRevisions.map((revision) => (
              <RevisionCard
                key={revision.id}
                revision={revision}
                active={activeAnchor === revision.anchor}
                onPinpoint={onPinpoint}
              />
            ))}
            {yesterdayRevisions.length > 0 && (
              <>
                <div className="timeline-label yesterday-label">
                  <span>昨天</span><span className="timeline-line" />
                </div>
                {yesterdayRevisions.map((revision) => (
                  <RevisionCard
                    key={revision.id}
                    revision={revision}
                    active={activeAnchor === revision.anchor}
                    onPinpoint={onPinpoint}
                  />
                ))}
              </>
            )}
            {visibleRevisions.length === 0 && (
              <div className="empty-revisions">没有找到相关修订记录</div>
            )}
          </div>
          <Button type="default" className="all-revisions-button" onClick={() => setSearchText('')}>
            查看全部修订记录 <Icon name="arrow" size={14} />
          </Button>
        </div>
      )}
    </aside>
  )
}
