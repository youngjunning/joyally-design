import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Gallery from './apps/gallery'
import Install from './install'
import PosterDeck from './poster-deck'
import photos from './reference-photos.json'
import { photoPalettes } from './foundations/photo-palettes'

function LakeSeasons(){
  return <figure className="lake-seasons" aria-label="临安青山湖四季取色">
    {['05','06','20','02'].map((id,i)=>{
      const photo=photos['qingshan-lake'].find(p=>p.src.endsWith('research-'+id+'.jpg'))!
      const color=photoPalettes['sparse-grove'][i]
      return <Link key={photo.src} href={'/themes/#jyd-season-tab-'+photo.season}
        aria-label={color.name+'，查看青山湖'+'春夏秋冬'[i]+'季画册'}>
        <img src={photo.src} loading="lazy" alt={photo.title}/>
        <span><i style={{backgroundColor:color.anchor}}/>{color.name}</span>
      </Link>
    })}
    <figcaption>临安青山湖 · 四季实拍　<a href="/references/qingshan-lake/README.md">摄影署名与许可 <ArrowUpRight size={13}/></a></figcaption>
  </figure>
}

const resources=[
  ['视觉语言','网格、色彩与层次','/foundations'],
  ['组件库','控件、布局与操作反馈','/components'],
  ['动效实验室','动手调节过渡和手势','/motion'],
  ['字体样张','用真实文本比较字形','/fonts'],
  ['工作台布局','对照信息密度与操作路径','/layouts'],
  ['UI 资源','从灵感库到开发工具','/resources'],
]

export default function Home(){
  return <main id="main" className="studio-page">
    <section className="studio-hero studio-wrap">
      <div className="studio-intro">
        <p className="studio-index" data-joyally-waive="eyebrow:展示可在编程助手中直接调用的技能名"><span/> $joyally-design</p>
        <h1>Joyally <em data-joyally-waive="accentWord:品牌字标用无衬线与斜体衬线组合表现字体设计">Design</em></h1>
        <p>给 AI 编程助手的设计工具箱。<br/>从一个想法开始，做出能交互的界面、<span>报告和演示稿。</span></p>
        <Install/>
        <div className="studio-start"><Link href="/guide">安装指南 <ArrowRight size={15}/></Link><Link href="/examples">试一个任务 <ArrowUpRight size={15}/></Link></div>
      </div>
      <PosterDeck/>
    </section>
    <Gallery home/>
    <section className="studio-wrap studio-themes" id="scenes">
      <div id="jyd-album"><h2>从实景到主题</h2><p>看一张照片里的光线、色彩和远近，如何落到界面上。</p>
        <Link href="/themes">浏览主题画册 <ArrowRight size={16}/></Link>
      </div>
      <Link href="/themes/#jyd-album" aria-label="打开青山湖四季画册"><img src="/references/qingshan-lake/research-02.jpg" loading="lazy" alt="青山湖晨光"/><span>青山湖　冬 / CatOnMars · CC BY 4.0</span></Link>
      <LakeSeasons/>
    </section>
    <section className="studio-wrap">
      <header className="studio-section"><h2>设计资源</h2><Link href="/method">了解设计方法 <ArrowRight size={16}/></Link></header>
      <div className="studio-index-grid">{resources.map(([title,desc,href])=><Link href={href} key={href}><b>{title}</b><p>{desc}</p><ArrowUpRight/></Link>)}</div>
    </section>
  </main>
}
