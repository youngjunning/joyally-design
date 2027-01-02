type Option = { name: string; use: string; url?: string }

export default function LayerOptions({ options, label }: { options?: Option[]; label: string }) {
  if (!options?.length) return null
  return <details className="layer-options">
    <summary aria-label={label + '选型参考'}>选型参考 · {options.length} 项</summary>
    <ul>
      {options.map(({ name, url, use }) => <li key={name}>
        {url ? <a href={url}>{name}</a> : <strong>{name}</strong>}　{use}
      </li>)}
    </ul>
  </details>
}
