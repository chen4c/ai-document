import type { Editor } from '@tiptap/core'
import { Button, Tooltip, Tree, type TreeProps } from 'antd'
import type { DataNode } from 'antd/es/tree'
import { useEditorState } from '@tiptap/react'
import { sections } from '../mock/document-data'
import { Icon } from './Icon'

function getTreeData(sectionTitles: Map<string, string>): DataNode[] {
  const treeData: DataNode[] = []
  const parentNodes: DataNode[] = []

  sections.forEach((section) => {
    const node: DataNode = {
      title: sectionTitles.get(section.id) ?? section.title,
      key: section.id,
    }
    const parent = parentNodes[section.level - 1]

    if (parent) {
      parent.children ??= []
      parent.children.push(node)
    } else {
      treeData.push(node)
    }

    parentNodes[section.level] = node
    parentNodes.length = section.level + 1
  })

  return treeData
}

interface TableOfContentsProps {
  editor: Editor | null
  activeAnchor: string
  collapsed: boolean
  onPinpoint: (anchor: string) => void
  onToggleCollapse: () => void
}

export function TableOfContents({
  editor,
  activeAnchor,
  collapsed,
  onPinpoint,
  onToggleCollapse,
}: TableOfContentsProps) {
  const document = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => currentEditor?.state.doc ?? null,
  })
  const sectionTitles = new Map<string, string>()
  document?.descendants((node) => {
    if (node.type.name === 'heading' && typeof node.attrs.anchorId === 'string') {
      sectionTitles.set(node.attrs.anchorId, node.textContent)
    }
  })
  const treeData = getTreeData(sectionTitles)
  const selectedSection = sections.find(
    (section) => activeAnchor === section.id || activeAnchor === `${section.id}-paragraph`,
  )

  const handleSelect: TreeProps['onSelect'] = (keys) => {
    const selectedKey = keys[0]
    if (typeof selectedKey === 'string') onPinpoint(selectedKey)
  }

  return (
    <aside className={`toc-panel${collapsed ? ' is-collapsed' : ''}`}>
      <div className="panel-heading">
        <div><span className="panel-eyebrow">DOCUMENT</span><h2>文档目录</h2></div>
        <div className="panel-heading-actions">
          <Tooltip title={collapsed ? '展开' : '收起'} placement="right">
            <Button
              type="text"
              className="panel-collapse"
              aria-label={collapsed ? '展开文档目录' : '收起文档目录'}
              aria-expanded={!collapsed}
              aria-controls="toc-content"
              icon={<Icon name="menu" />}
              onClick={onToggleCollapse}
            />
          </Tooltip>
        </div>
      </div>
      <div id="toc-content" className="toc-content" hidden={collapsed}>
        <div className="toc-document">
          <span className="toc-file-icon"><Icon name="file" size={15} /></span>
          <div><strong>规范税费服务管理</strong><small>共 4 个章节</small></div>
        </div>
        <nav className="toc-list" aria-label="文档目录">
          <Tree
            blockNode
            defaultExpandAll
            selectedKeys={selectedSection ? [selectedSection.id] : []}
            treeData={treeData}
            onSelect={handleSelect}
          />
        </nav>
        <div className="toc-footer">
          <div className="completion-label"><span>文档完整度</span><strong>86%</strong></div>
          <div className="completion-track"><span /></div>
          <span className="toc-footer-note"><Icon name="check" size={13} />结构清晰，内容待完善</span>
        </div>
      </div>
    </aside>
  )
}
