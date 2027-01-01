import Link from 'next/link';
import uiResourceStore from '@/content/joyally-design/ui-resources.json';
import fonts from '@/content/joyally-design/fonts.json';
import './resources.css';

const resources = uiResourceStore.favorites;
type ResourceGroup = { title: string; description: string; ids: string[] };

const groups: ResourceGroup[] = [
  { title: '组件基础', description: '操作、输入、无障碍行为和中后台基础', ids: ['e2d7af93bd038517', 'c5f2388e14577276', 'be0638f170471a61', '39a0e8784fa86465', 'c87b421fcb8b036f', '77816930b3acbcdc', 'ce11d50c8c1a996b', '3de629d87f7b8288', '98652632992a930f', '580f2a56f94c7ece', '8a0c7e645c092b1f'] },
  { title: '视觉组件与图表', description: '展示动效、视觉材质、图表与数据呈现', ids: ['7effb83123fa8cfc', 'bcb1c049a8ce9a46', 'a336e788f770a9b1', '46bc07bd2a6cac3e', '8358395a0a27e01c', 'd89f4c7a120e6b53', 'e310000000000005', 'edd1df4db200752b', 'dc5838b88a6813db', 'c4b02c6f566f1d08', '60b6a685cbcfad2a', 'd2201a2621571b61', '5b4fb6a845922428', '2bf0aaa1cffc8ef0', '428613e599eec36e', '203e4c52ade4c07a', '5d21b488276d757e', '59cd9d62b27cdf22'] },
  { title: '设计方法与工具', description: '设计评审、交互检索、动效、色彩与可访问性', ids: ['591457ce0916c5b4', 'd0da800340042252', '88d5a4b8269711d0', 'f74a6b67ba2828cb', 'ef8f76a8846ea88c', '570e13524b52986f', 'cd791f2c74a2845a', '7de12a9cb68f4305', 'a9e4f61d7c2038b5', '845736bf57c284ad', 'c2dc6108b096cc6d', '9005d098dc844cdb', 'edb98199bdeb908b', '24446e3e885f00ac', '1a6fc40b5313375e', 'a0c6d8d64b6deac1', 'e6357f1e7e944cc8', 'd3bd9702ef23672a', '5567b4656a385e4a', 'bbd73072ac77476a', '719b735db2d4d3c3', 'd59d2b6b4aa6df44'] },
];

export const metadata = { title: 'UI 资源 · Joyally Design', description: 'Joyally Design 的 UI 组件、动效与设计方法来源。' };

export default function UiResourcesPage() {
  const sections = groups.map((group, index) => ({
    ...group,
    anchor: `ui-group-${index}`,
  }));

  return <main id="main" className="jyd-doc-page jyd-ui-resources-page"><div className="jyd-wrap">
    <div className="jyd-page-head"><span className="jyd-overline">UI RESOURCES / 设计资源</span><h1>让来源可回查，<br /><em>让组件按需使用。</em></h1><p>浏览 {resources.length} 条组件、交互和设计方法资源，前往原作者页面查看示例与使用条件。<Link href="/ui-layers">怎样把参考用到项目里</Link></p></div>
    <nav className="jyd-ui-jumps" aria-label="资源分类">
      {sections.map(group => <a key={group.anchor} href={`#${group.anchor}`}>{group.title} <span>{group.ids.length}</span></a>)}
      <Link href="/fonts/">字体样张 →</Link>
    </nav>
    {sections.map((group, index) => (
      <section className="jyd-ui-resource-section" id={group.anchor} key={group.anchor} aria-labelledby={`${group.anchor}-title`}>
        <div className="jyd-ui-section-head">
          <div>
            <span className="jyd-overline">COLLECTION / {String(index + 1).padStart(2, '0')}</span>
            <h2 id={`${group.anchor}-title`}>{group.title}</h2>
            <p>{group.description}</p>
          </div>
          <span>{group.ids.length} 条</span>
        </div>
        <div className="jyd-ui-resource-grid">
          {group.ids.map(id => {
            const item = resources.find(resource => resource.id === id);
            if (!item) return null;

            return <article className="jyd-ui-resource-card" id={item.id} key={item.id}>
              <span className="jyd-ui-resource-type">{item.tags.slice(0, 3).join(' / ')}</span>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <div className="jyd-ui-resource-actions">
                <a href={item.url} target="_blank" rel="noopener noreferrer">打开原始来源 ↗</a>
                {item.id === '591457ce0916c5b4' && <a href="/motion/#bottom-tab-selection">体验交互示例</a>}
                {item.id === '7effb83123fa8cfc' && <a href="/themes/#scene-pencil-draft">查看铅笔稿主题 →</a>}
              </div>
            </article>;
          })}
        </div>
      </section>
    ))}
    <section className="jyd-ui-resource-section" id="fonts" aria-labelledby="font-directory-title">
      <div className="jyd-ui-section-head">
        <div>
          <h2 id="font-directory-title">字体</h2>
          <p>到字体栏目对比字标、页面标题和界面文字的样张。</p>
        </div>
        <Link href="/fonts/">打开字体栏目 →</Link>
      </div>
      <ul className="jyd-ui-font-links">
        {fonts.map(font => <li id={font.id} key={font.id}><Link href={`/fonts/#${font.id}`}>{font.title}</Link></li>)}
      </ul>
    </section>
  </div></main>;
}
