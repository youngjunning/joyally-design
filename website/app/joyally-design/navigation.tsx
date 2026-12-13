'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AudioLines, BookOpen, Boxes, Compass, Gem, Layers3, LayoutGrid, Library, Palette, PanelsTopLeft, Sparkles } from 'lucide-react';

const links = [
  { href: '/joyally-design', label: '总览', icon: Compass },
  { href: '/joyally-design/examples', label: '怎么用', icon: BookOpen },
  { href: '/joyally-design/apps', label: '应用广场', icon: LayoutGrid },
  { href: '/joyally-design/layouts', label: '布局', icon: PanelsTopLeft },
  { href: '/joyally-design/foundations', label: '视觉语言', icon: Palette },
  { href: '/joyally-design/materials', label: '材质', icon: Layers3 },
  { href: '/joyally-design/components', label: '组件', icon: Boxes },
  { href: '/joyally-design/ai-elements', label: 'AI Elements', icon: Sparkles },
  { href: '/joyally-design/motion', label: 'Motion', icon: AudioLines },
  { href: '/joyally-design/method', label: '设计方法', icon: Gem },
  { href: '/joyally-design/anti-ai', label: '去 AI 味', icon: Sparkles },
  { href: '/joyally-design/resources', label: 'UI 资源', icon: Library },
];

export default function Navigation() {
  const pathname = usePathname();
  return <nav className="jyd-nav" aria-label="Joyally Design 导航">{links.map(link => <Link key={link.href} href={link.href} aria-current={(pathname.replace(/\/$/, '') || '/joyally-design') === link.href ? 'page' : undefined}><link.icon size={15} strokeWidth={1.8} aria-hidden="true" />{link.label}</Link>)}<Link className="jyd-mobile-back" href="/guide.html">使用手册 ↗</Link></nav>;
}
