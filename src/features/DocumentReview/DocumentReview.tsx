import { useEffect, useRef, useState } from 'react'
import { Avatar, Button, Input, Tag, Tooltip, message } from 'antd'
import { EditorContent, useEditor } from '@tiptap/react'
import { Extension } from '@tiptap/core'
import { Highlight } from '@tiptap/extension-highlight'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'
import { StarterKit } from '@tiptap/starter-kit'
import './DocumentReview.scss'

type IconName =
  | 'arrow'
  | 'bell'
  | 'bold'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'comment'
  | 'file'
  | 'italic'
  | 'list'
  | 'more'
  | 'redo'
  | 'search'
  | 'share'
  | 'undo'

function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, string> = {
    arrow: 'M5 12h14M13 6l6 6-6 6',
    bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4',
    bold: 'M6 4h7a4 4 0 0 1 0 8H6zm0 8h8a4 4 0 0 1 0 8H6z',
    check: 'm5 12 4 4L19 6',
    chevron: 'm9 18 6-6-6-6',
    clock: 'M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    comment: 'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6M8 13h8m-8 4h8',
    italic: 'M19 4h-9m4 16H5m10-16L9 20',
    list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    redo: 'M3 7v6h6m12 4v-6h-6m6 0a9 9 0 0 0-15-3L3 13m18-2-3 5a9 9 0 0 1-15 0',
    search: 'm20 20-4.5-4.5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
    share: 'M12 16V4m-5 5 5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5',
    undo: 'M3 7v6h6m12 4v-6h-6m-6 4a9 9 0 0 0 15 3l3-6M3 11l3-5a9 9 0 0 1 15 0',
  }

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}

const sections = [
  { id: 'notice', title: '通知正文', level: 0 },
  { id: 'basis', title: '一、工作依据', level: 0 },
  { id: 'scope', title: '二、适用范围', level: 0 },
  { id: 'requirements', title: '三、工作要求', level: 0 },
  { id: 'filing', title: '（一）规范申报管理', level: 1 },
  { id: 'service', title: '（二）优化办税服务', level: 1 },
  { id: 'safeguard', title: '四、组织保障', level: 0 },
  { id: 'attachment', title: '附件：政策依据清单', level: 0 },
]

const revisions = [
  {
    id: 'revision-1',
    anchor: 'scope-paragraph',
    name: '王晓宁',
    role: '政策法规处',
    initials: '王',
    color: '#dceafe',
    time: '今天 14:32',
    type: '文字调整',
    title: '明确适用对象',
    detail: '将“纳税人”调整为“实行查账征收的纳税人”，进一步明确本通知适用范围。',
  },
  {
    id: 'revision-2',
    anchor: 'filing-paragraph',
    name: '李  明',
    role: '征管和科技发展处',
    initials: '李',
    color: '#eee7ff',
    time: '今天 13:18',
    type: '新增内容',
    title: '补充申报管理要求',
    detail: '新增申报数据校验及异常提醒要求，建议与现行征管流程保持一致。',
  },
  {
    id: 'revision-3',
    anchor: 'service-paragraph',
    name: '陈  莉',
    role: '纳税服务处',
    initials: '陈',
    color: '#ffeadb',
    time: '今天 11:06',
    type: '意见建议',
    title: '优化服务表述',
    detail: '建议增加线上辅导渠道，便于纳税人及时了解政策口径及办理要求。',
  },
  {
    id: 'revision-4',
    anchor: 'safeguard-paragraph',
    name: '赵建国',
    role: '办公室',
    initials: '赵',
    color: '#dff3ea',
    time: '昨天 17:45',
    type: '格式调整',
    title: '补充组织保障',
    detail: '完善部门协同和政策宣传相关要求，增强文件执行的可操作性。',
  },
]

const anchorPluginKey = new PluginKey<string>('documentAnchor')

const anchorExtension = Extension.create({
  name: 'documentAnchor',
  addGlobalAttributes() {
    return [
      {
        types: ['heading', 'paragraph'],
        attributes: {
          anchorId: {
            default: null,
            parseHTML: (element: HTMLElement) => element.getAttribute('data-anchor'),
            renderHTML: (attributes: { anchorId?: string | null }) =>
              attributes.anchorId ? { 'data-anchor': attributes.anchorId } : {},
          },
        },
      },
    ]
  },
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: anchorPluginKey,
        state: {
          init: () => 'notice',
          apply: (transaction, activeAnchor: string) =>
            transaction.getMeta(anchorPluginKey) ?? activeAnchor,
        },
        props: {
          decorations: (state) => {
            const activeAnchor = anchorPluginKey.getState(state)
            if (!activeAnchor) return null
            const decorations: Decoration[] = []
            state.doc.descendants((node, position) => {
              if (node.attrs.anchorId === activeAnchor) {
                decorations.push(
                  Decoration.node(position, position + node.nodeSize, { class: 'is-pinned' }),
                )
              }
            })
            return DecorationSet.create(state.doc, decorations)
          },
        },
      }),
    ]
  },
})

const initialContent = {
  type: 'doc',
  content: [
    {
      type: 'heading',
      attrs: { level: 1 },
      content: [{ type: 'text', text: '关于进一步规范税费服务管理工作的通知' }],
    },
    {
      type: 'paragraph',
      attrs: { textAlign: 'center' },
      content: [{ type: 'text', text: '税总办发〔2026〕18号' }],
    },
    {
      type: 'paragraph',
      attrs: { anchorId: 'notice' },
      content: [{ type: 'text', text: '国家税务总局各省、自治区、直辖市和计划单列市税务局，局内各单位：' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '为深入贯彻落实党中央、国务院关于优化营商环境的决策部署，持续提升税费服务质效，切实维护纳税人缴费人合法权益，现就进一步规范税费服务管理工作通知如下。' }],
    },
    { type: 'heading', attrs: { level: 2, anchorId: 'basis' }, content: [{ type: 'text', text: '一、工作依据' }] },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '坚持以习近平新时代中国特色社会主义思想为指导，全面贯彻党的二十大和二十届历次全会精神，按照《中华人民共和国税收征收管理法》及其实施细则等有关规定，统一服务标准，规范业务流程，强化数字赋能。' }],
    },
    { type: 'heading', attrs: { level: 2, anchorId: 'scope' }, content: [{ type: 'text', text: '二、适用范围' }] },
    {
      type: 'paragraph',
      attrs: { anchorId: 'scope-paragraph' },
      content: [
        { type: 'text', text: '本通知适用于' },
        { type: 'text', marks: [{ type: 'highlight', attrs: { color: '#fff1c2' } }], text: '依法办理税务登记并实行查账征收的纳税人，以及依法办理涉税事项的缴费人' },
        { type: 'text', text: '。各地税务机关可结合本地实际细化工作举措，但不得擅自增加办理条件或办理环节。' },
      ],
    },
    { type: 'heading', attrs: { level: 2, anchorId: 'requirements' }, content: [{ type: 'text', text: '三、工作要求' }] },
    { type: 'heading', attrs: { level: 3, anchorId: 'filing' }, content: [{ type: 'text', text: '（一）规范申报管理' }] },
    {
      type: 'paragraph',
      attrs: { anchorId: 'filing-paragraph' },
      content: [
        { type: 'text', text: '各级税务机关应依托电子税务局等渠道，' },
        { type: 'text', marks: [{ type: 'highlight', attrs: { color: '#e5f2ff' } }], text: '加强申报数据逻辑校验，完善申报异常提醒机制' },
        { type: 'text', text: '。对符合规定的更正申报申请，应依法及时受理，不得以系统校验提示代替法定审核程序。' },
      ],
    },
    { type: 'heading', attrs: { level: 3, anchorId: 'service' }, content: [{ type: 'text', text: '（二）优化办税服务' }] },
    {
      type: 'paragraph',
      attrs: { anchorId: 'service-paragraph' },
      content: [{ type: 'text', text: '持续推进办税缴费事项网上办、掌上办，完善线上政策咨询和操作辅导服务。对老年人、残疾人等特殊群体，保留必要的线下服务渠道，提供便利化办理支持。' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '各地应严格落实首问责任、一次性告知等制度，依法保护纳税人缴费人个人信息和商业秘密。涉及跨部门协同办理的事项，应明确牵头单位和办理时限。' }],
    },
    { type: 'heading', attrs: { level: 2, anchorId: 'safeguard' }, content: [{ type: 'text', text: '四、组织保障' }] },
    {
      type: 'paragraph',
      attrs: { anchorId: 'safeguard-paragraph' },
      content: [{ type: 'text', text: '各省税务机关要加强组织领导，明确责任分工，做好业务培训和政策宣传。执行中遇有重要情况，请及时向国家税务总局报告。' }],
    },
    { type: 'heading', attrs: { level: 2, anchorId: 'attachment' }, content: [{ type: 'text', text: '附件：政策依据清单' }] },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '1. 中华人民共和国税收征收管理法\n2. 中华人民共和国税收征收管理法实施细则\n3. 关于进一步深化税收征管改革的意见' }],
    },
    {
      type: 'paragraph',
      attrs: { textAlign: 'right' },
      content: [{ type: 'text', text: '国家税务总局办公厅\n2026年12月18日' }],
    },
  ],
}

export function DocumentReview() {
  const [activeAnchor, setActiveAnchor] = useState('notice')
  const [searchText, setSearchText] = useState('')
  const editorPaneRef = useRef<HTMLDivElement>(null)
  const [messageApi, contextHolder] = message.useMessage()
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit, Highlight.configure({ multicolor: true }), anchorExtension],
    content: initialContent,
    editorProps: {
      attributes: {
        class: 'review-editor',
        'aria-label': '税务公文正文',
      },
    },
  })

  useEffect(() => {
    const pane = editorPaneRef.current
    if (!pane || !editor) return
    editor.view.dispatch(editor.state.tr.setMeta(anchorPluginKey, activeAnchor))
    const frame = window.requestAnimationFrame(() => {
      pane.querySelector<HTMLElement>(`[data-anchor="${activeAnchor}"]`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [activeAnchor, editor])

  const pinpoint = (anchor: string) => {
    setActiveAnchor(anchor)
  }

  const visibleRevisions = revisions.filter((revision) =>
    `${revision.title} ${revision.detail} ${revision.name}`.includes(searchText.trim()),
  )

  const saveDraft = () => messageApi.success('草稿已保存')

  return (
    <div className="review-app">
      {contextHolder}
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
          <Button className="quiet-button" icon={<Icon name="share" />}>分享</Button>
          <Button className="quiet-button" onClick={saveDraft}>保存草稿</Button>
          <Button type="primary" className="submit-button" icon={<Icon name="arrow" size={15} />} onClick={() => messageApi.success('已提交至审核流程')}>提交审核</Button>
        </div>
      </section>

      <main className="review-layout">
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
                onClick={() => pinpoint(section.id)}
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

        <section className="editor-column" aria-label="文档编辑器">
          <div className="editor-toolbar">
            <Tooltip title="撤销"><Button type="text" aria-label="撤销" icon={<Icon name="undo" />} onClick={() => editor?.chain().focus().undo().run()} /></Tooltip>
            <Tooltip title="重做"><Button type="text" aria-label="重做" icon={<Icon name="redo" />} onClick={() => editor?.chain().focus().redo().run()} /></Tooltip>
            <span className="toolbar-divider" />
            <Button type="text" className={editor?.isActive('bold') ? 'format-active' : ''} aria-label="加粗" icon={<Icon name="bold" />} onClick={() => editor?.chain().focus().toggleBold().run()} />
            <Button type="text" className={editor?.isActive('italic') ? 'format-active' : ''} aria-label="斜体" icon={<Icon name="italic" />} onClick={() => editor?.chain().focus().toggleItalic().run()} />
            <Button type="text" className={editor?.isActive('bulletList') ? 'format-active' : ''} aria-label="项目符号列表" icon={<Icon name="list" />} onClick={() => editor?.chain().focus().toggleBulletList().run()} />
            <span className="toolbar-divider" />
            <span className="editor-mode"><span />自动保存已开启</span>
            <Tooltip title="搜索修订"><Button type="text" aria-label="搜索修订" icon={<Icon name="search" />} onClick={() => document.querySelector<HTMLInputElement>('.revision-search input')?.focus()} /></Tooltip>
          </div>
          <div className="document-scroll" ref={editorPaneRef}>
            <div className="paper">
              <div className="paper-kicker"><span>国家税务总局办公厅</span><span>政策文件 · 征求意见稿</span></div>
              <EditorContent editor={editor} />
              <div className="paper-end"><span>— 正 文 完 —</span></div>
            </div>
          </div>
          <footer className="editor-footer">
            <span>共 1,286 字</span><span className="footer-dot" /><span>第 1 / 3 页</span>
            <span className="footer-spacer" /><span className="keyboard-hint">提示：点击右侧修订记录可快速定位 <kbd>⌘</kbd><kbd>F</kbd></span>
          </footer>
        </section>

        <aside className="revision-panel">
          <div className="revision-heading">
            <div><span className="panel-eyebrow">REVIEW ACTIVITY</span><h2>修订记录 <span className="revision-count">{revisions.length}</span></h2></div>
            <Button type="text" className="panel-more" aria-label="修订选项" icon={<Icon name="more" />} />
          </div>
          <div className="revision-summary">
            <div className="summary-avatars">
              <Avatar size={25} className="avatar-blue">王</Avatar><Avatar size={25} className="avatar-purple">李</Avatar><Avatar size={25} className="avatar-peach">陈</Avatar><span>+2</span>
            </div>
            <span><strong>5 位</strong>协作者参与审阅</span>
          </div>
          <Input
            className="revision-search"
            prefix={<Icon name="search" size={15} />}
            placeholder="搜索修订记录"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            allowClear
          />
          <div className="revision-list">
            <div className="timeline-label"><span>今天</span><span className="timeline-line" /></div>
            {visibleRevisions.filter((revision) => revision.time.startsWith('今天')).map((revision) => (
              <article
                key={revision.id}
                className={`revision-card${activeAnchor === revision.anchor ? ' selected' : ''}`}
                onClick={() => pinpoint(revision.anchor)}
              >
                <div className="revision-card-top">
                  <Avatar size={30} style={{ backgroundColor: revision.color, color: '#475569' }}>{revision.initials}</Avatar>
                  <div className="revision-author"><strong>{revision.name}</strong><span>{revision.role}</span></div>
                  <span className="revision-time">{revision.time.replace('今天 ', '')}</span>
                </div>
                <Tag className={`revision-tag tag-${revision.type === '新增内容' ? 'new' : revision.type === '意见建议' ? 'suggestion' : 'edit'}`}>{revision.type}</Tag>
                <h3>{revision.title}</h3>
                <p>{revision.detail}</p>
                <button className="pinpoint-link" type="button" onClick={(event) => { event.stopPropagation(); pinpoint(revision.anchor) }}>
                  <Icon name="comment" size={13} />定位到正文 <Icon name="arrow" size={12} />
                </button>
              </article>
            ))}
            {visibleRevisions.some((revision) => revision.time.startsWith('昨天')) && (
              <>
                <div className="timeline-label yesterday-label"><span>昨天</span><span className="timeline-line" /></div>
                {visibleRevisions.filter((revision) => revision.time.startsWith('昨天')).map((revision) => (
                  <article
                    key={revision.id}
                    className={`revision-card${activeAnchor === revision.anchor ? ' selected' : ''}`}
                    onClick={() => pinpoint(revision.anchor)}
                  >
                    <div className="revision-card-top">
                      <Avatar size={30} style={{ backgroundColor: revision.color, color: '#475569' }}>{revision.initials}</Avatar>
                      <div className="revision-author"><strong>{revision.name}</strong><span>{revision.role}</span></div>
                      <span className="revision-time">17:45</span>
                    </div>
                    <Tag className="revision-tag tag-edit">{revision.type}</Tag>
                    <h3>{revision.title}</h3>
                    <p>{revision.detail}</p>
                    <button className="pinpoint-link" type="button" onClick={(event) => { event.stopPropagation(); pinpoint(revision.anchor) }}>
                      <Icon name="comment" size={13} />定位到正文 <Icon name="arrow" size={12} />
                    </button>
                  </article>
                ))}
              </>
            )}
            {visibleRevisions.length === 0 && <div className="empty-revisions">没有找到相关修订记录</div>}
          </div>
          <Button type="default" className="all-revisions-button" onClick={() => setSearchText('')}>查看全部修订记录 <Icon name="arrow" size={14} /></Button>
        </aside>
      </main>
    </div>
  )
}
