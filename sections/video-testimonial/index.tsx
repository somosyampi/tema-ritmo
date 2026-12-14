import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { Rating } from '@useyampi/store-components/rating'
import { Video } from '@useyampi/store-components/video'
import { Block, Hint, Icon, productOf, route, type Props } from '../../src/shared'
import Link from '../../src/shims/link'

export default function VideoTestimonial({ settings, store, model, preview }: Props) {
  if (!settings.url && !settings.quote) return preview && <Hint>Cole o endereço do vídeo no YouTube e escreva a frase em destaque.</Hint>
  const href = settings.cta_link ? route(settings.cta_link, store) : productOf(model) ? `#${OFFER_ID}` : null

  return (
    <Block settings={settings} name="video-testimonial">
      <div className="vt wrap" data-media={settings.media_position} data-video={settings.url ? undefined : 'none'}>
        {settings.url && (
          <div className="vt-media">
            <Video url={settings.url} title={settings.name ? `Depoimento de ${settings.name}` : 'Depoimento'} sizes="(min-width: 900px) 50vw, 100vw" labels={{ play: 'Assistir ao depoimento' }} />
          </div>
        )}
        <figure className="vt-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {Number(settings.rating) > 0 && <Rating value={settings.rating} />}
          {settings.quote && <blockquote>{settings.quote}</blockquote>}
          {settings.name && (
            <figcaption>
              <strong>{settings.name}</strong>
              {settings.detail && <span>{settings.detail}</span>}
            </figcaption>
          )}
          {settings.cta_label && href && (
            <Link href={href} className="button">
              {settings.cta_label}
              <Icon name="arrow-right" />
            </Link>
          )}
        </figure>
      </div>
    </Block>
  )
}
