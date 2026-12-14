import { youtubeId } from '@useyampi/store-components/lib/format'
import type { Banner } from '@useyampi/store-components/lib/home'
import type { CSSProperties } from 'react'
import { HeroVideo } from '../../src/islands'
import { Actions, Art, isFirst, Scene, Words, type Props } from '../../src/shared'

export default function Hero({ id, settings, store, model }: Props) {
  const style = (model.settings.hero_style as string) || 'cinema'
  const banners: Banner[] = settings.banners
  const video = settings.video ? youtubeId(settings.video) : null
  const photo = banners.length > 0 || !!video
  const priority = isFirst(model, id)
  const first = store.categories[0]
  const buttons = { ...settings, cta_link: settings.cta_link || (first ? `/${first.slug}` : '/') }
  const title: string = settings.title || ''

  return (
    <section
      className="hero"
      data-style={style}
      data-height={settings.height}
      data-align={settings.align}
      data-position={settings.position}
      data-scheme={photo ? 'overlay' : settings.scheme || 'bg'}
      data-media={photo ? 'photo' : 'art'}
      style={{ '--shade': `${settings.overlay ?? 35}%` } as CSSProperties}
    >
      <div className="hero-stage">
        <div className="hero-media">
          {banners.length > 0 ? (
            // ponytail: sem troca automática, que pede JavaScript; as setas e os marcadores são os do navegador (::scroll-button), onde houver.
            <ul className="hero-slides rail" data-count={banners.length} tabIndex={banners.length > 1 ? 0 : undefined} aria-label={banners.length > 1 ? 'Banners' : undefined}>
              {banners.map((banner, index) => (
                <li key={banner.id}>
                  <Art banner={banner} store={store} sizes="100vw" priority={priority && index === 0} portrait />
                </li>
              ))}
            </ul>
          ) : (
            <Scene kind={Number(settings.art) || 1} />
          )}
          {video && <HeroVideo id={video} title={title || 'Vídeo'} mobile={settings.video_mobile === true} />}
        </div>

        {style === 'marquee' && title && (
          <div className="hero-marquee" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1, 2, 3].map((copy) => (
                <span key={copy}>
                  {title}
                  <i />
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="hero-content wrap">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {title && (
            <h2 className="hero-title">
              <Words text={title} />
            </h2>
          )}
          {settings.text && <p className="lede">{settings.text}</p>}
          <Actions settings={buttons} store={store} />
        </div>

        {settings.scroll_cue !== false && (
          <span className="hero-cue" aria-hidden="true">
            Role
            <span />
          </span>
        )}
      </div>
    </section>
  )
}
