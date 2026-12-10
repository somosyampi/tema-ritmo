import type { CSSProperties } from 'react'
import { payment } from '../../src/card'
import { Icon, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

type Item = { icon: string; text: string; link?: string | null }

export default function Ticker({ settings, store }: Props) {
  const { pix, parcels } = payment(store)
  const own = (settings.items as Settings[]).filter((item) => item.text) as Item[]
  const items: Item[] = [
    ...(settings.payments !== false && pix > 0 ? [{ icon: 'pix', text: `${pix}% off no Pix` }] : []),
    ...(settings.payments !== false && parcels > 1 ? [{ icon: 'card', text: `Até ${parcels}x sem juros` }] : []),
    ...own,
  ]
  if (!items.length) return null
  // Cada metade da faixa precisa cobrir a tela: com poucas frases, elas se repetem.
  const half = Array.from({ length: Math.ceil(8 / items.length) }, () => items).flat()
  const list = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} inert={copy || undefined} className={copy ? 'ticker-copy' : undefined}>
      {half.map((item, index) => (
        <li key={index} data-repeat={index >= items.length || undefined}>
          <Icon name={item.icon} />
          {item.link ? <Link href={route(item.link, store)}>{item.text}</Link> : item.text}
        </li>
      ))}
    </ul>
  )

  return (
    <section
      className="ticker"
      data-scheme={settings.scheme || 'accent'}
      data-direction={settings.direction}
      data-size={settings.size}
      style={{ '--speed': settings.speed === 'slow' ? '72s' : settings.speed === 'fast' ? '24s' : '44s' } as CSSProperties}
      aria-label="Vantagens da loja"
    >
      <div className="ticker-track">
        {list(false)}
        {list(true)}
      </div>
    </section>
  )
}
