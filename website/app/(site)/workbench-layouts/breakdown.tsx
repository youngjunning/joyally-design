type StudyId = 'overview' | 'team' | 'commerce' | 'operations' | 'analysis';

type Breakdown = {
  sourceArea: string;
  palette: { name: string; hex: string; role: string }[];
  materials: { name: string; layers: string; use: string }[];
  details: { source: string; translation: string }[];
};

export const breakdowns: Record<StudyId, Breakdown> = {
  overview: {
    sourceArea: '参考图 1 · Finexis 工作台区域',
    palette: [
      { name: '深紫墨', hex: '#292144', role: '导航选中、主操作与数值文字' },
      { name: '紫灰画布', hex: '#F3F2F8', role: '应用外框与导航底' },
      { name: '青绿亮面', hex: '#93D5D3', role: '主指标卡的上层反光' },
      { name: '深青绿', hex: '#2AA19D', role: '主卡下缘与面积图主线' },
      { name: '淡紫哑光', hex: '#ECECF0', role: '次级指标卡' },
    ],
    materials: [
      { name: '青绿釉面', layers: '深浅渐变底 → 半透明内层 → 细亮边 → 底部水纹', use: '本月任务总量主卡' },
      { name: '柔雾胶囊', layers: '乳白半透明面 → 背景模糊 → 内侧高光 → 轻投影', use: '顶栏导航与左侧图标码头' },
      { name: '淡紫哑光', layers: '低对比渐变 → 实色阅读区 → 极细描边', use: '两个统计卡；表格和图表保持不透明' },
    ],
    details: [
      { source: '原图的主卡有内外两层边界', translation: '在小可任务总量卡中保留内层亮面和下缘更深的青绿色。' },
      { source: '原图的导航和图标栏悬浮在紫灰底上', translation: '导航做柔雾胶囊，图标栏另设一层半透明白色承托。' },
      { source: '原图的数据区用清晰白面承载阅读', translation: '最近任务、趋势图和来源图保持实底，只在图形中使用透明渐变。' },
    ],
  },
  team: {
    sourceArea: '参考图 2 · 上半幅 Green Flag 工作台',
    palette: [
      { name: '雾蓝外框', hex: '#CBD5E1', role: '工作台外部承托' },
      { name: '冷白导航', hex: '#F8FAFC', role: '空间切换与项目目录' },
      { name: '浅灰蓝', hex: '#EFF3F7', role: '工作区与回顾栏底' },
      { name: '高亮青', hex: '#00D3F2', role: '选中负载柱与数据焦点' },
      { name: '深蓝墨', hex: '#303849', role: '文字、环形图中心' },
    ],
    materials: [
      { name: '冷雾分层', layers: '白色顶栏 → 冷白目录 → 灰蓝主区 → 细线分栏', use: '四列工作区的远近关系' },
      { name: '青色负载柱', layers: '灰蓝底柱 → 斜纹内柱 → 青色选中态', use: '工作量概览的焦点日期' },
      { name: '刻度环盘', layers: '浅色刻度盘 → 多段彩环 → 深色中心', use: '右侧每日时间回顾' },
    ],
    details: [
      { source: '原图同时保留空间码头与项目目录', translation: '小可工作台也分成窄图标栏和文字目录，而不是合为一个侧栏。' },
      { source: '工作量图有普通柱、叠加柱和选中柱', translation: '双柱图保留主次亮度，选中日期使用高亮青。' },
      { source: '右栏的环盘与个人记录相连', translation: '环形时间回顾、个人统计和当天事件保持在同一列。' },
    ],
  },
  commerce: {
    sourceArea: '参考图 5 · 上半幅 Grocify 工作台',
    palette: [
      { name: '冷白框架', hex: '#ECF0F3', role: '左侧目录与工作台外框' },
      { name: '亮绿', hex: '#17CB59', role: '当前导航与主要新增操作' },
      { name: '电光蓝', hex: '#01ABF0', role: '趋势图和订单指标' },
      { name: '莓红', hex: '#FF3867', role: '成员指标与负向变化' },
      { name: '柔紫', hex: '#8E75EA', role: '销售指标与点阵微图' },
    ],
    materials: [
      { name: '冷白玻璃外框', layers: '蓝灰底 → 乳白目录 → 极浅边缘高光', use: '应用边界与左侧目录' },
      { name: '光谱报告条', layers: '青白 → 暖粉 → 冷蓝的柔和横向光带', use: 'AI 报告提示区' },
      { name: '彩色数据层', layers: '白色实底 → 彩色图标与点阵 → 斜纹图柱', use: '四个指标卡和任务趋势' },
    ],
    details: [
      { source: '原图四个指标各有独立色相', translation: '任务、运行、成员、交付分别使用紫、蓝、粉、绿，不用单色卡组。' },
      { source: '销售趋势的柱体带斜线纹理', translation: '任务趋势沿用斜纹柱，突出中段回落。' },
      { source: '对象表是稳定的白色阅读面', translation: '技能明细保持实底和浅灰表头，彩色只用于状态与动作。' },
    ],
  },
  operations: {
    sourceArea: '参考图 6 · 上半幅 Truemove 工作台',
    palette: [
      { name: '暖灰画布', hex: '#EDEDED', role: '浏览器外侧背景' },
      { name: '实白卡面', hex: '#FFFFFF', role: '指标、图表与动态队列' },
      { name: '紫罗兰', hex: '#7F7AFF', role: '选中图柱与主要操作' },
      { name: '浅薰衣草', hex: '#E8E5FF', role: '未选中月度数据' },
      { name: '状态绿', hex: '#21BD59', role: '增长和成功状态' },
    ],
    materials: [
      { name: '白色哑光模块', layers: '白色实体面 → 细灰边 → 几乎不可见的阴影', use: '六个运行指标与图表容器' },
      { name: '紫色量柱', layers: '浅紫底量 → 深紫选中段 → 白色断层', use: '交付概览月度图' },
      { name: '边框事件卡', layers: '无渐变白面 → 1px 描边 → 状态小标签', use: '右侧持续更新的最近动态' },
    ],
    details: [
      { source: '原图偏重密度而非装饰', translation: '六个指标采用紧凑 3×2 网格，背景保持稳定。' },
      { source: '右侧事件逐条独立成卡', translation: '每条任务动态有时间、位置、状态和下一步按钮。' },
      { source: '紫色只集中在焦点图柱与按钮', translation: '未选中柱体与表格退到浅灰紫，避免满屏高饱和。' },
    ],
  },
  analysis: {
    sourceArea: '参考图 5 · 下半幅 Cascade 桑基图',
    palette: [
      { name: '冷灰画布', hex: '#F4F5F7', role: '分析工作台底色' },
      { name: '来源紫', hex: '#784DFF', role: '第一列主要来源节点' },
      { name: '执行蓝', hex: '#276FFE', role: '第二列执行方式节点' },
      { name: '结果青', hex: '#1EBCF3', role: '第三列结果节点' },
      { name: '不透明白', hex: '#FFFFFF', role: '筛选器与报告卡' },
    ],
    materials: [
      { name: '半透明流带', layers: '紫蓝渐变 → 分支透明度 → 交叠处保留可见层次', use: '来源到执行再到结果的桑基图' },
      { name: '实底筛选卡', layers: '白色实体面 → 大圆角 → 柔和悬浮阴影', use: '固定在右侧的条件栏' },
      { name: '灰色报告托盘', layers: '浅灰底托 → 白色单卡 → 轻边界', use: '画布下方的新报告区' },
    ],
    details: [
      { source: '原图来源、卡、支出分成三列', translation: '小可示例改为任务来源、执行方式、处理结果，保留三段流向。' },
      { source: '流带在交叉处仍能读出透明关系', translation: '不同分支使用渐变和透明度，不把桑基图画成不透明色块。' },
      { source: '筛选栏独立悬浮于分析画布右侧', translation: '时间、执行方式、任务类别聚在同一实底面板。' },
    ],
  },
};

export function StudyBreakdown({ id }: { id: StudyId }) {
  const guide = breakdowns[id];
  return <section className="jwl-breakdown" data-study={id} aria-labelledby="jwl-breakdown-title">
    <div className="jwl-study-head"><div><small>DESIGN ANATOMY / 设计拆解</small><h2 id="jwl-breakdown-title">看清颜色与材质</h2><p>{`${guide.sourceArea}。`}下列 HEX 为嵌入原图的局部近似取样，表达视觉角色，并非原作者公布的设计 token。</p></div></div>
    <div className="jwl-breakdown-grid">
      <section className="jwl-breakdown-panel jwl-palette-panel" aria-labelledby="jwl-palette-title"><h3 id="jwl-palette-title"><span>01</span> 配色角色</h3><div className="jwl-palette-list">{guide.palette.map(color => <div className="jwl-palette-row" key={color.name}><i style={{ backgroundColor: color.hex }} aria-hidden="true"/><div><strong>{color.name}</strong><small>{color.role}</small></div><code>{color.hex}</code></div>)}</div></section>
      <section className="jwl-breakdown-panel jwl-material-panel" aria-labelledby="jwl-material-title"><h3 id="jwl-material-title"><span>02</span> 材质分层</h3><div className="jwl-material-list">{guide.materials.map((material, index) => <article className="jwl-material-row" key={material.name}><div className="jwl-material-sample" data-layer={index} aria-hidden="true"><i/><b/><em/></div><div><strong>{material.name}</strong><p>{material.layers}</p><small>用在：{material.use}</small></div></article>)}</div></section>
    </div>
    <section className="jwl-breakdown-panel jwl-detail-map" aria-labelledby="jwl-detail-title"><h3 id="jwl-detail-title"><span>03</span> 原图细节与小可映射</h3><div>{guide.details.map((detail, index) => <article key={detail.source}><small>0{index + 1} / 原图</small><strong>{detail.source}</strong><p>{detail.translation}</p></article>)}</div></section>
  </section>;
}
