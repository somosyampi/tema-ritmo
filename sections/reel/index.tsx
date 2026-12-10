import type { CSSProperties } from 'react'
import { Block, Icon, Intro, route, Scene, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Reel({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.image || item.title)
  if (!items.length) return null

  return (
    <Block settings={settings} name="reel-block">
      <div className="reel" data-ratio={settings.ratio} style={{ '--n': items.length } as CSSProperties}>
        <div className="reel-sticky">
          <div className="wrap">
            <Intro settings={settings} />
          </div>
          <ol className="reel-track rail" tabIndex={0} aria-label={settings.title || 'Galeria'}>
            {items.map((item, index) => (
              <li key={index} className="reel-frame">
                <span className="reel-media">
                  {item.image ? <Image src={item.image.url} alt={item.image.alt ?? ''} fill sizes="(min-width: 900px) 34vw, 78vw" /> : <Scene kind={index + 3} />}
                  {settings.numbers !== false && (
                    <span className="reel-number" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  )}
                </span>
                {item.title && <h3>{item.title}</h3>}
                {item.text && <p>{item.text}</p>}
                {item.link && (
                  <Link href={route(item.link, store)} className="more">
                    {item.link_label || 'Ver mais'}
                    <Icon name="arrow-right" />
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Block>
  )
}
