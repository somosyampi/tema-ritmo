import { youtubeId } from '@useyampi/store-components/lib/format'
import { Video } from '@useyampi/store-components/video'
import { HeroVideo } from '../../src/islands'
import { Block, Hint, productOf, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function ProductMotion({ settings, model, preview }: Props) {
  const product = productOf(model)
  const id = product?.video ? youtubeId(product.video) : null
  if (!product?.video || !id) return preview && <Hint>Este produto não tem vídeo no cadastro. A seção aparece nos produtos que têm.</Hint>
  const title = settings.title || `Vídeo de ${product.name}`
  const loop = settings.mode === 'loop'

  return (
    <Block settings={settings} name="motion">
      {(settings.eyebrow || settings.title || settings.text) && (
        <header className="motion-intro wrap">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.text && <p className="lede">{settings.text}</p>}
        </header>
      )}
      <div className="motion-frame" data-width={settings.width} data-mode={loop ? 'loop' : 'click'}>
        {loop ? (
          <>
            <Image className="motion-poster" src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="100vw" />
            <HeroVideo id={id} title={title} mobile={false} />
            <a className="motion-link" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener">
              Assistir com som no YouTube
            </a>
          </>
        ) : (
          <Video url={product.video} title={title} sizes="100vw" labels={{ play: `Assistir ao vídeo de ${product.name}` }} />
        )}
      </div>
    </Block>
  )
}
