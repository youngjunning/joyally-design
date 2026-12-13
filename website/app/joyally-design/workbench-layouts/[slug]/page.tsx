import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { demos, studies } from '../demos';
import { breakdowns, StudyBreakdown } from '../breakdown';
import '../layouts.css';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return studies.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = studies.find(item => item.id === slug);
  return { title: study ? `${study.title} · 工作台布局 · Joyally Design` : '工作台布局 · Joyally Design' };
}

export default async function WorkbenchLayoutDetail({ params }: Params) {
  const { slug } = await params;
  const study = studies.find(item => item.id === slug);
  if (!study) notFound();
  const Demo = demos[study.id];
  return <main id="main" className="jyd-doc-page jwl-page jwl-detail-page"><div className="jyd-wrap">
    <nav className="jwl-detail-breadcrumb" aria-label="面包屑"><Link href="/joyally-design/layouts">布局</Link><span>/</span><Link href="/joyally-design/workbench-layouts">工作台布局</Link><span>/</span><strong>{study.title}</strong></nav>
    <header className="jyd-page-head"><span className="jyd-overline">LAYOUT STUDY {study.number} / 独立详情</span><h1>{study.title}</h1><p>{study.point} 下方依次展示小可工作台样例、原图配色与材质拆解；文字和数值为演示。</p></header>
    <section className="jwl-detail-demo" aria-label={`${study.title}主题适配样例`}><Demo /></section>
    <StudyBreakdown id={study.id} />
    <section className="jwl-detail-reference" aria-labelledby="reference-title"><div className="jwl-study-head"><div><small>ORIGINAL REFERENCE / 原图</small><h2 id="reference-title">对照原图</h2><p>前往作者原文查看完整画面，并与本页的布局拆解对照。</p></div><a href="https://mp.weixin.qq.com/s/etNY6AusjJqv8phTM3cSxg" target="_blank" rel="noreferrer">蓝繁UI设计 · 原文 <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" /></a></div></section>
    <nav className="jwl-detail-switch" aria-label="其他工作台布局">{studies.filter(item => item.id !== study.id).map(item => <Link href={`/joyally-design/workbench-layouts/${item.id}`} key={item.id}><small>{item.number}</small>{item.title}<span aria-hidden="true"><ArrowUpRight size={14} strokeWidth={1.8} /></span></Link>)}</nav>
  </div></main>;
}
