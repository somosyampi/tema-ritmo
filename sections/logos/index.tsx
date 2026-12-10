import type { CSSProperties } from 'react'
import { Block, Intro, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const EXAMPLES = ['Marca', 'Marca', 'Marca', 'Marca', 'Marca'].map((name) => ({ name, image: null, link: null }))

export default function Logos({ settings, store, preview }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.image || item.name)
  const logos = items.length || !preview ? items : EXAMPLES
  if (!logos.length) return null
  const marquee = settings.layout === 'marquee'
  const repeat = marquee ? Math.ceil(8 / logos.length) : 1
  const list = (copy: boolean) => (
    <ul className="logo-list" aria-hidden={copy || undefined}>
      {Array.from({ length: repeat }, () => logos)
        .flat()
        .map((logo, index) => {
          const hidden = copy || index >= logos.length
          const mark = logo.image ? (
            <Image src={logo.image.url} alt={hidden ? '' : logo.image.alt || logo.name || ''} width={240} height={120} sizes="240px" />
          ) : (
            <span className="logo-word">{logo.name}</span>
          )
          return (
            <li key={index} aria-hidden={(!copy && hidden) || undefined}>
              {logo.link ? (
                <Link href={route(logo.link, store)} tabIndex={hidden ? -1 : undefined}>
                  {mark}
                </Link>
              ) : (
                mark
              )}
            </li>
          )
        })}
    </ul>
  )

  return (
    <Block settings={settings} name="logos">
      <div className="wrap">
        <Intro settings={settings} center />
      </div>
      {/* A segunda cópia emenda o fim da faixa no começo; quem ouve a página só ouve a primeira. */}
      <div className="logo-strip" data-layout={settings.layout} data-mono={settings.monochrome || undefined} style={{ '--logo-h': `${settings.height ?? 32}px` } as CSSProperties}>
        <div className="marquee-track">
          {list(false)}
          {marquee && list(true)}
        </div>
      </div>
      {marquee && (
        <label className="marquee-toggle wrap">
          <input type="checkbox" />
          <span>Pausar a faixa</span>
        </label>
      )}
    </Block>
  )
}
