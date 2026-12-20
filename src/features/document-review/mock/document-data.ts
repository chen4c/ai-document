import type { DocumentSection, Revision } from '@/types/document-review'

export const sections: DocumentSection[] = [
  { id: 'notice', title: '通知正文', level: 0 },
  { id: 'basis', title: '一、工作依据', level: 0 },
  { id: 'scope', title: '二、适用范围', level: 0 },
  { id: 'requirements', title: '三、工作要求', level: 0 },
  { id: 'filing', title: '（一）规范申报管理', level: 1 },
  { id: 'service', title: '（二）优化办税服务', level: 1 },
  { id: 'risk', title: '（三）加强风险防控和权益保障', level: 1 },
  { id: 'coordination', title: '（四）健全协同办理机制', level: 1 },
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
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '各级税务机关要坚持依法依规、公开透明、便民高效的原则，进一步统一服务标准，优化办理流程，完善问题响应和跟踪反馈机制。通过规范服务事项、明确办理要求、强化过程管理，推动各项税费服务举措落实到岗、责任到人。' }],
    },
    { type: 'heading', attrs: { level: 2, anchorId: 'basis' }, content: [{ type: 'text', text: '一、工作依据' }] },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '坚持以习近平新时代中国特色社会主义思想为指导，全面贯彻党的二十大和二十届历次全会精神，按照《中华人民共和国税收征收管理法》及其实施细则等有关规定，统一服务标准，规范业务流程，强化数字赋能。' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '工作中应当坚持依法行政与优化服务并重，严格执行现行税收法律法规和政务服务要求。对政策规定明确的事项，及时、准确做好办理和解释；对需要进一步核实的事项，应说明核实内容、办理时限及后续联系渠道，确保处理过程有依据、可查询、可追溯。' }],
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
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '本通知所称税费服务，包括申报缴纳、发票办理、信息报告、证明开具、政策咨询和涉税事项辅导等服务内容。涉及行政复议、行政诉讼及其他依法适用专门程序的事项，按照相关法律法规和配套制度办理。' }],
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
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '对校验发现的疑点，应以清晰、易懂的方式提示可能存在的问题及相关政策依据，并提供申报口径说明或咨询渠道。确需纳税人补充资料的，应一次性告知资料名称、提交方式和办理期限；不得要求重复提交已依法共享或可通过系统核验取得的信息。' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '各地应定期分析申报异常提醒的触发情况和后续处理结果，及时校准校验规则，减少误报和重复提醒。对因系统故障、数据传输异常等原因影响正常办理的，应做好登记、告知和补办衔接，并按规定留存处理记录。' }],
    },
    { type: 'heading', attrs: { level: 3, anchorId: 'service' }, content: [{ type: 'text', text: '（二）优化办税服务' }] },
    {
      type: 'paragraph',
      attrs: { anchorId: 'service-paragraph' },
      content: [{ type: 'text', text: '持续推进办税缴费事项网上办、掌上办，完善线上政策咨询和操作辅导服务。对老年人、残疾人等特殊群体，保留必要的线下服务渠道，提供便利化办理支持。' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '对办理流程相对复杂、涉及多个环节的事项，应通过办事指南、页面提示或窗口告知等方式，说明办理条件、操作步骤、办理时限和结果查询方式。鼓励通过预约办理、远程辅导和智能咨询等方式分流服务需求，同时为不便使用线上渠道的人员提供必要的人工协助。' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '各地应严格落实首问责任、一次性告知等制度，依法保护纳税人缴费人个人信息和商业秘密。涉及跨部门协同办理的事项，应明确牵头单位和办理时限。' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '建立服务质量意见收集和处理机制，对咨询、投诉及办件评价中反映集中的问题，及时分析原因并反馈处理进展。对政策理解存在差异的，应统一内部答复口径；需要上级部门明确的，按程序请示并做好阶段性说明，避免简单转办或重复要求群众反映。' }],
    },
    { type: 'heading', attrs: { level: 3, anchorId: 'risk' }, content: [{ type: 'text', text: '（三）加强风险防控和权益保障' }] },
    {
      type: 'paragraph',
      attrs: { anchorId: 'risk-paragraph' },
      content: [{ type: 'text', text: '严格落实数据安全和个人信息保护要求，按照履职需要确定信息查询、使用和留存范围，规范账号权限管理及资料流转。通过线上渠道提供服务时，应加强身份核验和风险提示，不得超出办理事项所需收集、使用个人信息。' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '依法保障纳税人缴费人的知情权、陈述权和救济权。对办理结果、补正要求或处理依据有疑问的，应提供清晰说明和适当的咨询、反馈渠道；发现办理差错的，应及时核实并依规更正。对涉及权益影响较大的事项，应加强审核把关，确保事实清楚、依据充分、程序规范。' }],
    },
    { type: 'heading', attrs: { level: 3, anchorId: 'coordination' }, content: [{ type: 'text', text: '（四）健全协同办理机制' }] },
    {
      type: 'paragraph',
      attrs: { anchorId: 'coordination-paragraph' },
      content: [{ type: 'text', text: '对需要内部多个岗位或跨部门协同办理的事项，应明确牵头岗位、配合责任、材料流转方式和办结时限。加强业务系统与服务渠道之间的信息衔接，及时同步办理进度和结果；确因系统或职责边界暂不能协同办理的，应向办事人员说明原因、替代路径及后续联系单位。' }],
    },
    { type: 'heading', attrs: { level: 2, anchorId: 'safeguard' }, content: [{ type: 'text', text: '四、组织保障' }] },
    {
      type: 'paragraph',
      attrs: { anchorId: 'safeguard-paragraph' },
      content: [{ type: 'text', text: '各省税务机关要加强组织领导，明确责任分工，建立主要负责同志统筹、业务部门协同、基层单位落实的工作机制。结合本地实际细化任务安排，明确牵头部门、配合部门和完成时限，确保各项要求落实到具体岗位。' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '加强一线服务人员政策培训和业务辅导，及时更新办事指南、知识库及常见问题答复。对新出台或调整的政策，做好内部解读和服务渠道同步更新；通过案例复盘、业务交流等方式提升复杂事项处理能力，确保不同地区、不同渠道答复基本一致。' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '健全日常监测和问题整改机制，定期梳理办理时长、补正情况、咨询热点和意见建议，形成问题清单并跟踪整改结果。对具有普遍性的流程问题，及时优化系统提示和服务指引；对落实过程中发现的重要情况，按规定请示报告。' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '各级税务机关要严格落实保密和数据安全责任，妥善管理服务过程中形成的资料和记录。组织开展工作时，应统筹考虑基层承接能力，注重实际效果，避免层层加码和重复填报。' }],
    },
    { type: 'heading', attrs: { level: 2, anchorId: 'attachment' }, content: [{ type: 'text', text: '附件：政策依据清单' }] },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '1. 中华人民共和国税收征收管理法\n2. 中华人民共和国税收征收管理法实施细则\n3. 中华人民共和国个人信息保护法\n4. 中华人民共和国数据安全法\n5. 政务服务标准化、规范化、便利化相关制度文件\n6. 税费服务管理及纳税缴费服务相关现行制度' }],
    },
    {
      type: 'paragraph',
      content: [{ type: 'text', text: '各地在执行中应结合现行有效的法律法规和制度文件进行具体落实；本清单用于工作参考，具体适用依据以办理事项对应的现行规定为准。' }],
    },
    {
      type: 'paragraph',
      attrs: { textAlign: 'right' },
      content: [{ type: 'text', text: '国家税务总局办公厅\n2026年12月18日' }],
    },
  ],
}
