import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { payment, pixPrice } from '../../src/card'
import { Block, Icon, productOf, route, Scene, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Closeup({ settings, store, model }: Props) {
  const chosen = settings.product as CardProduct | null
  const own = productOf(model)
  const photo = settings.image?.url ?? chosen?.images.data[0]?.url ?? own?.images[1]?.url ?? own?.images[0]?.url ?? null
  const product = !settings.image && (chosen || own) ? true : undefined
  const href = settings.cta_link ? route(settings.cta_link, store) : chosen ? `/produto/${chosen.slug}` : null
  const prices = chosen?.prices.data
  const pix = prices ? pixPrice(prices, payment(store)) : null

  return (
    <Block settings={settings} name="closeup-block">
      <div className="closeup wrap" data-zoom={settings.zoom} data-text={settings.text_position}>
        <div className="closeup-media">
          {photo ? <Image src={photo} alt={settings.image?.alt ?? ''} fill sizes="(min-width: 900px) 60vw, 100vw" data-product={product} /> : <Scene kind={2} />}
        </div>
        <div className="closeup-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.text && <p className="lede">{settings.text}</p>}
          {chosen && prices && (
            <div className="closeup-price">
              <p className="closeup-name">{chosen.name}</p>
              <Price prices={prices} />
              {pix && <p className="note">{brl(pix)} no Pix</p>}
            </div>
          )}
          {settings.cta_label && href && (
            <Link href={href} className="button">
              {settings.cta_label}
              <Icon name="arrow-right" />
            </Link>
          )}
        </div>
      </div>
    </Block>
  )
}
