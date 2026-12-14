import type { Banner } from '@useyampi/store-components/lib/home'
import { Actions, Art, Block, isFirst, Rich, Scene, type Props } from '../../src/shared'

export default function ImageText({ id, settings, store, model }: Props) {
  const banners: Banner[] = settings.banners.slice(0, 2)

  return (
    <Block settings={settings} name="image-text">
      <div
        className="image-text-grid wrap"
        data-flip={settings.flip || undefined}
        data-media={settings.media_width}
        data-ratio={settings.ratio}
        data-count={banners.length || undefined}
        data-parallax={settings.parallax !== false || undefined}
      >
        <div className="image-text-media">
          {banners.length > 0 ? (
            banners.map((banner, index) => (
              <Art key={banner.id} banner={banner} store={store} sizes={index ? '(min-width: 900px) 20vw, 40vw' : '(min-width: 900px) 50vw, 100vw'} priority={isFirst(model, id) && index === 0} portrait />
            ))
          ) : (
            <Scene kind={3} />
          )}
        </div>
        <div className="image-text-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          <Rich value={settings.text} />
          <Actions settings={settings} store={store} />
        </div>
      </div>
    </Block>
  )
}
