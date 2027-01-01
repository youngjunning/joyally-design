import categories from '../../assets/applications.json'

import { applicationTask } from '../../scripts/application-task.mjs'

export const appCategories = categories
export const apps = categories.flatMap(({ works, ...category }) =>
  works.map(work => ({
    ...work, category,
    href: '/apps/' + work.slug + '/',
    preview: '/previews/apps/' + work.slug + '.webp',
    prompt: applicationTask(category, work),
  })))
export type Exhibit = typeof apps[number]
export const byType = (id: string) => apps.filter(item => item.category.id === id)
