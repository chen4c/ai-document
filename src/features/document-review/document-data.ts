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

export const sections: DocumentSection[] = [
  { id: 'notice', title: '通知正文', level: 0 },
  { id: 'basis', title: '一、工作依据', level: 0 },
  { id: 'scope', title: '二、适用范围', level: 0 },
  { id: 'requirements', title: '三、工作要求', level: 0 },
  { id: 'filing', title: '（一）规范申报管理', level: 1 },
  { id: 'service', title: '（二）优化办税服务', level: 1 },
  { id: 'safeguard', title: '四、组织保障', level: 0 },
  { id: 'attachment', title: '附件：政策依据清单', level: 0 },
]

export const revisions: Revision[] = [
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

export const initialContent = {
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
