'use client';

import { useState } from 'react';
import { Button } from '@/components/joyally/ui/button';
import { Input } from '@/components/joyally/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/joyally/ui/select';
import { Textarea } from '@/components/joyally/ui/textarea';

const themes = ['青山湖', '西湖', '苏州园林', '马尔代夫', '阿尔卑斯雪山', '香奈儿精致风', '太空', '英伦老钱风'] as const;
const sample = '给团队评审虚构的协作工作台改版：本月 4 个主要页面全部完成，14 个关键接口中 12 个联调通过，20 条核心用例中 18 条通过。批量导出偶发超时，权限变更后的状态回写有延迟。下周先修复并回归，再在一个团队小范围试用。请按结论、证据、风险和下一步组织；这些数字只用于演示。';

export default function DeckStarter({ previewHref }: { previewHref: string }) {
  const [brief, setBrief] = useState('');
  const [audience, setAudience] = useState('团队评审');
  const [theme, setTheme] = useState<(typeof themes)[number]>('青山湖');
  const [pages, setPages] = useState('6');
  const [message, setMessage] = useState('');

  async function copyRequest() {
    if (!brief.trim()) {
      setMessage('先写下这次要讲的内容，或填入示例。');
      document.getElementById('jyd-deck-brief')?.focus();
      return;
    }
    const request = `$joyally-design 请把下面的内容做成给${audience.trim() || '听众'}看的 ${pages} 页 HTML 演示稿，采用「${theme}」主题。按结论、证据和下一步组织，每页只讲一个重点并附讲稿。只使用我提供或可核对的事实与数字；缺少依据的地方标注待补，不编造。交付可离线播放的单文件 HTML 和可编辑的逐页源稿，并给出预览方式。\n\n内容与材料：\n${brief.trim()}`;
    try {
      await navigator.clipboard.writeText(request);
      setMessage('制作要求已复制。粘贴到已安装 Joyally Design 的 Codex 对话，可继续附上文档、数据或截图。');
    } catch {
      setMessage('复制失败，请允许浏览器使用剪贴板后重试。');
    }
  }

  return <div className="jyd-deck-starter">
    <div className="jyd-deck-form">
      <div className="jyd-deck-form-head"><span className="jyd-overline">01 / 填写需求</span><h3>说清楚要讲什么</h3><p>写目标和主要内容，详细材料可以复制要求后一起发给 Codex。</p></div>
      <label htmlFor="jyd-deck-brief">这次要讲的内容</label>
      <Textarea id="jyd-deck-brief" value={brief} onChange={event => { setBrief(event.target.value); setMessage(''); }} placeholder="例如：给团队讲本月项目进展。结论是……依据有……下周要……" rows={5} />
      <div className="jyd-deck-fields">
        <div><label htmlFor="jyd-deck-audience">给谁看</label><Input id="jyd-deck-audience" value={audience} onChange={event => setAudience(event.target.value)} maxLength={40} /></div>
        <div><label htmlFor="jyd-deck-pages">页数</label><Select value={pages} onValueChange={value => value != null && setPages(value)}><SelectTrigger id="jyd-deck-pages" className="jyd-deck-select"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="4">4 页</SelectItem><SelectItem value="6">6 页</SelectItem><SelectItem value="8">8 页</SelectItem></SelectContent></Select></div>
        <div><label htmlFor="jyd-deck-theme">视觉主题</label><Select value={theme} onValueChange={value => value != null && setTheme(value as (typeof themes)[number])}><SelectTrigger id="jyd-deck-theme" className="jyd-deck-select"><SelectValue /></SelectTrigger><SelectContent>{themes.map(item => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select></div>
      </div>
      <div className="jyd-deck-form-actions"><Button type="button" className="jyd-deck-copy" onClick={copyRequest}>复制制作要求 <span aria-hidden="true">↗</span></Button><Button type="button" variant="outline" className="jyd-deck-sample" onClick={() => { setBrief(sample); setMessage('已填入虚构示例，请换成你的真实内容。'); }}>填入示例</Button></div>
      <p className="jyd-deck-feedback" role="status" aria-live="polite">{message || '复制后粘贴到已安装 Joyally Design 的 Codex 对话中。'}</p>
    </div>
    <aside className="jyd-deck-guide" aria-label="制作步骤与交付内容">
      <span className="jyd-overline">02 / 交给 Codex</span>
      <h3>附上材料，拿到成品</h3>
      <ol><li><strong>复制制作要求</strong><span>把它发到 Codex 对话，附上文档、数据或截图。</span></li><li><strong>查看演示稿</strong><span>收到预览后逐页核对事实、讲稿和排版。</span></li><li><strong>保存并播放</strong><span>下载单文件 HTML；离线打开后用方向键翻页，按 S 查看讲稿。</span></li></ol>
      <a href={previewHref} target="_blank" rel="noreferrer">先看六页示例 <span aria-hidden="true">↗</span></a>
      <p>示例数据为虚构。这里帮你准备制作要求，成品由 Codex 根据你的材料生成。</p>
    </aside>
  </div>;
}
