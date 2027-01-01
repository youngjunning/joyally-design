import { apps } from '@/content/applications'
import ExhibitFrame from './frame'
import './exhibit.css'

export function generateStaticParams() {
  return apps.map(({ slug }) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const item = apps.find(app => app.slug === slug)!
  return { title: item.name + ' · Joyally Design', description: item.goal }
}

export default async function Demo({ params }: Props) {
  const { slug } = await params
  return <ExhibitFrame key={slug} slug={slug} />
}
