import { Button } from 'antd'
import { sections } from '../document-data'
import { Icon } from './Icon'

interface TableOfContentsProps {
  activeAnchor: string
  onPinpoint: (anchor: string) => void
}

export function TableOfContents({ activeAnchor, onPinpoint }: TableOfContentsProps) {
  return (
    <aside className="toc-panel">
      <div className="panel-heading">
        <div><span className="panel-eyebrow">DOCUMENT</span><h2>文档目录</h2></div>
        <Button type="text" className="panel-more" aria-label="目录选项" icon={<Icon name="more" />} />
      </div>
      <div className="toc-document">
        <span className="toc-file-icon"><Icon name="file" size={15} /></span>
        <div><strong>规范税费服务管理</strong><small>共 4 个章节</small></div>
      </div>
      <nav className="toc-list" aria-label="文档目录">
        {sections.map((section, index) => (
          <button
            key={section.id}
            type="button"
            className={`toc-item${activeAnchor === section.id || activeAnchor === `${section.id}-paragraph` ? ' active' : ''}${section.level ? ' nested' : ''}`}
            style={{ '--toc-index': index } as React.CSSProperties}
            onClick={() => onPinpoint(section.id)}
          >
            {section.level ? <span className="toc-branch" /> : <span className="toc-dot" />}
            <span>{section.title}</span>
          </button>
        ))}
      </nav>
      <div className="toc-footer">
        <div className="completion-label"><span>文档完整度</span><strong>86%</strong></div>
        <div className="completion-track"><span /></div>
        <span className="toc-footer-note"><Icon name="check" size={13} />结构清晰，内容待完善</span>
      </div>
    </aside>
  )
}
