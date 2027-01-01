import type { ReactNode } from 'react'
import styles from './scenic-banner.module.css'

export interface ScenicBannerProps {
  title: string
  eyebrow?: ReactNode
  /** Decorative image or illustration. Keep actions in children. */
  artwork: ReactNode
  children?: ReactNode
  bordered?: boolean
  heading?: 'h1' | 'h2' | 'h3'
  className?: string
}

export function ScenicBanner({
  title, eyebrow, artwork, children, bordered = true, heading: Heading = 'h2', className,
}: ScenicBannerProps) {
  return (
    <div className={[styles.container, className].filter(Boolean).join(' ')} data-slot="scenic-banner">
      <header className={styles.banner} data-bordered={bordered}>
        <div className={styles.art} aria-hidden="true" inert>{artwork}</div>
        <div className={styles.copy}>
          {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
          <Heading className={styles.title}>{title}</Heading>
          {children && <div className={styles.summary}>{children}</div>}
        </div>
      </header>
    </div>
  )
}
