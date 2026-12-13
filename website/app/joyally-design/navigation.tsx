'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './navigation.module.css';

const base = '/joyally-design';
const groups = [
  { label: '开始使用', links: [
    { label: '使用手册', href: '/guide.html' },
    { label: '使用示例', href: base + '/examples' },
  ] },
  { label: '设计指南', links: [
    { label: '视觉语言', href: base + '/foundations' },
    { label: '材质', href: base + '/materials' },
    { label: '设计方法', href: base + '/method' },
    { label: '去 AI 味', href: base + '/anti-ai' },
  ] },
  { label: '组件与动效', links: [
    { label: '组件', href: base + '/components' },
    { label: 'AI Elements', href: base + '/ai-elements' },
    { label: 'Motion 动效', href: base + '/motion' },
  ] },
  { label: '案例与资源', links: [
    { label: '应用广场', href: base + '/apps' },
    { label: '落地页案例', href: base + '/landing-pages' },
    { label: '布局案例', href: base + '/layouts' },
    { label: 'UI 资源', href: base + '/resources' },
  ] },
];

export default function Navigation() {
  const nav = useRef<HTMLElement>(null);
  const pathname = usePathname().replace(/\/$/, '');
  const isLayoutStudy = pathname === base + '/workshop' || pathname.startsWith(base + '/workbench-layouts');
  const section = isLayoutStudy ? base + '/layouts' : pathname;

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) {
        nav.current?.querySelector('details[open]')?.removeAttribute('open');
      }
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);

  useEffect(() => {
    nav.current?.querySelector('details[open]')?.removeAttribute('open');
  }, [pathname]);

  return (
    <nav ref={nav} className={styles.nav} aria-label="Joyally Design 导航">
      {groups.map(group => (
        <details key={group.label} name="design-navigation" className={styles.group}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
          }}
          onKeyDown={event => {
            if (event.key === 'Escape' && event.currentTarget.open) {
              event.currentTarget.open = false;
              event.currentTarget.querySelector('summary')?.focus();
            }
          }}>
          <summary className={styles.trigger} data-current={group.links.some(link => link.href === section) || undefined}>
            {group.label}<ChevronDown size={13} strokeWidth={1.8} aria-hidden="true" />
          </summary>
          <ul className={styles.panel}>
            {group.links.map(link => (
              <li key={link.href}>
                <Link href={link.href} aria-current={link.href === section ? (isLayoutStudy ? 'location' : 'page') : undefined}
                  onClick={event => {
                    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                      event.currentTarget.closest('details')?.removeAttribute('open');
                    }
                  }}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </nav>
  );
}
