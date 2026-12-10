import type { CSSProperties } from 'react'
import { Block, Hint, Intro, productOf, route, Scene, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Frame = { url: string; alt: string; product: boolean } | null

export function Story({ settings, store, model, preview }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text || item.image)
  if (!items.length) return preview && <Hint>Escreva ao menos um capítulo nos campos da seção.</Hint>
  const photos = productOf(model)?.images ?? []
  const frame = (item: Settings, index: number): Frame =>
    item.image ? { url: item.image.url, alt: item.image.alt ?? '', product: false } : photos.length ? { url: photos[index % photos.length].url, alt: '', product: true } : null
  const names = items.map((_, index) => `--story-${index}`)
  const picture = (item: Settings, index: number, sizes: string) => {
    const found = frame(item, index)
    return found ? <Image src={found.url} alt={found.alt} fill sizes={sizes} data-product={found.product || undefined} /> : <Scene kind={index + 2} label={String(index + 1).padStart(2, '0')} />
  }

  return (
    <Block settings={settings} name="chapters">
      <div className="wrap">
        <Intro settings={{ eyebrow: settings.eyebrow, title: settings.title, align: settings.align }} />
        <div className="story" data-media={settings.media_position} data-fit={settings.fit} style={{ timelineScope: names.join(', ') } as CSSProperties}>
          <div className="story-media" aria-hidden="true">
            {items.map((item, index) => (
              <span key={index} className="story-frame" style={{ animationTimeline: names[index] } as CSSProperties}>
                {picture(item, index, '(min-width: 900px) 50vw, 1px')}
              </span>
            ))}
            <span className="story-count">
              <span>{String(items.length).padStart(2, '0')}</span>
            </span>
          </div>
          <ol className="story-steps">
            {items.map((item, index) => (
              <li key={index} className="story-step" style={{ viewTimelineName: names[index] } as CSSProperties}>
                <span className="story-inline">{picture(item, index, '(min-width: 900px) 1px, 100vw')}</span>
                <span className="story-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.eyebrow && <p className="eyebrow">{item.eyebrow}</p>}
                {item.title && <h3>{item.title}</h3>}
                {item.text && <p className="lede">{item.text}</p>}
                {item.cta_label && (
                  <Link href={route(item.cta_link || (store.categories[0] ? `/${store.categories[0].slug}` : '/'), store)} className="more">
                    {item.cta_label}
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

export default Story
