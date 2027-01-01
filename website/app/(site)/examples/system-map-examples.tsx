import CopyBlock from './copy-block';
import './system-map-examples.css';

const prompts = {
  mindmap: '$joyally-diagrams 请用「团队任务平台」这组虚构材料制作思维导图：产品入口有 Web 工作台和移动端；业务能力有任务创建、分派、处理；技术支撑有 API、数据库、对象存储；交付与观测有发布和日志。主分支保持同一层级，交付可编辑的 Markmap Markdown 和可折叠 HTML。',
  layered: '$joyally-diagrams 请把虚构的团队任务平台画成分层架构图：入口层放 Web 工作台和移动端，能力层放任务创建与处理，服务层放 API，数据层放数据库与对象存储；身份和日志作为横向支撑。按职责分层，交付可编辑 HTML，不用上下位置暗示每个节点直接调用。',
  relationships: '$joyally-diagrams 请把虚构的团队任务平台画成系统架构关系图。只画已给出的关系：Web 工作台向 API 发请求；API 读写数据库、上传文件到对象存储、写日志到日志平台。每条线标注方向与动作，交付 architecture 类型的 JSON 源文件和可缩放 HTML。',
} as const;

export default function SystemMapExamples() {
  return (
    <section className="jyd-doc-section jyd-system-map-examples" aria-labelledby="system-map-examples">
      <div className="jyd-section-head">
        <div><span className="jyd-overline">SYSTEM MAPS / 图的使用方式</span><h2 id="system-map-examples">同一系统，画三种图</h2></div>
        <p>以下都是虚构的「团队任务平台」。选图之前，先想清楚读者要看范围、职责，还是具体调用。</p>
      </div>
      <div className="jyd-system-map-grid">
        <article className="jyd-system-map-card">
          <div className="jyd-system-map-preview jyd-system-map-mind" aria-label="思维导图示意：团队任务平台分为产品入口、业务能力、技术支撑和交付观测">
            <svg viewBox="0 0 420 220" aria-hidden="true"><path d="M210 110 C155 110 155 52 115 52M210 110 C155 110 155 168 115 168M210 110 C265 110 265 52 305 52M210 110 C265 110 265 168 305 168" /></svg>
            <span className="jyd-map-root">团队任务平台</span><span className="jyd-map-leaf jyd-map-leaf-a">产品入口</span><span className="jyd-map-leaf jyd-map-leaf-b">业务能力</span><span className="jyd-map-leaf jyd-map-leaf-c">技术支撑</span><span className="jyd-map-leaf jyd-map-leaf-d">交付与观测</span>
          </div>
          <div className="jyd-system-map-copy"><span className="jyd-overline">01 / 脑图</span><h3>先看范围与归属</h3><p>围绕一个主题展开分支，适合盘点系统包含什么。分支线表示分类，不表示调用。</p><CopyBlock label="复制脑图制作要求" text={prompts.mindmap} /><small>交付：Markmap Markdown ＋ 可折叠 HTML</small></div>
        </article>
        <article className="jyd-system-map-card">
          <div className="jyd-system-map-preview jyd-system-map-layered" aria-label="分层架构图示意：入口、能力、服务、数据四层，身份与日志横向支撑">
            <div className="jyd-layer-rail">身份<br />日志</div><div className="jyd-layer-stack"><span><b>01 入口</b>Web · 移动端</span><span><b>02 能力</b>创建 · 处理</span><span><b>03 服务</b>API</span><span><b>04 数据</b>数据库 · 对象存储</span></div>
          </div>
          <div className="jyd-system-map-copy"><span className="jyd-overline">02 / 分层架构图</span><h3>看职责放在哪里</h3><p>把能力放到对应职责层，横向平台单独呈现。上下排列不等于每个节点之间都有调用。</p><CopyBlock label="复制分层图制作要求" text={prompts.layered} /><small>交付：可编辑 HTML ＋ 静态导出</small></div>
        </article>
        <article className="jyd-system-map-card">
          <div className="jyd-system-map-preview jyd-system-map-relations">
            <svg viewBox="0 0 420 220" role="img" aria-label="关系架构图示意：Web 请求 API，API 分别读写数据库、上传对象存储和写日志">
              <defs><marker id="jyd-system-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7" /></marker></defs>
              <g className="jyd-relation-edges"><path d="M118 110H166" /><path d="M250 110H301" /><path d="M225 88V48H301" /><path d="M225 132V174H301" /></g>
              <g className="jyd-relation-nodes"><rect x="30" y="88" width="88" height="44" rx="10"/><rect x="166" y="88" width="84" height="44" rx="10"/><rect x="301" y="22" width="104" height="44" rx="10"/><rect x="301" y="88" width="104" height="44" rx="10"/><rect x="301" y="154" width="104" height="44" rx="10"/></g>
              <g className="jyd-relation-labels"><text x="74" y="115">Web</text><text x="208" y="115">API</text><text x="353" y="49">数据库</text><text x="353" y="115">对象存储</text><text x="353" y="181">日志平台</text></g>
            </svg>
          </div>
          <div className="jyd-system-map-copy"><span className="jyd-overline">03 / 关系架构图</span><h3>看谁与谁相连</h3><p>每条线写明方向和动作，适合说明请求、读写与观测链路。只画有依据的关系。</p><CopyBlock label="复制关系图制作要求" text={prompts.relationships} /><small>交付：architecture JSON ＋ 可缩放 HTML</small></div>
        </article>
      </div>
    </section>
  );
}
