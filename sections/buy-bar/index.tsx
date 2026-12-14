import { brl } from '@useyampi/store-components/lib/format'
import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { Price } from '@useyampi/store-components/price'
import { Hint, productOf, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function BuyBar({ settings, model, preview }: Props) {
  const product = productOf(model)
  if (!product) return preview && <Hint>A barra de compra aparece no produto e na landing page.</Hint>
  const { prices } = product
  const photo = product.images[0]?.url
  const pix = settings.pix !== false && prices.pix && prices.pix.discount_percent > 0 ? prices.pix.price : null
  const parcels = settings.installments !== false ? prices.installments?.data?.text : null

  return (
    <aside className="buy-bar" data-style={(model.settings.lp_bar as string) || 'full'} aria-label="Comprar">
      <div className="buy-bar-inner">
        {settings.photo !== false && photo && (
          <span className="buy-bar-photo">
            <Image src={photo} alt="" width={56} height={56} sizes="56px" />
          </span>
        )}
        <div className="buy-bar-info">
          <p className="buy-bar-name">{product.name}</p>
          <div className="buy-bar-price">
            <Price prices={prices} />
            {(pix || parcels) && (
              <p className="note">
                {pix && `${brl(pix)} no Pix`}
                {pix && parcels && ' · '}
                {parcels}
              </p>
            )}
          </div>
        </div>
        {settings.note && <p className="buy-bar-note">{settings.note}</p>}
        <a href={`#${OFFER_ID}`} className="button button-buy">
          {settings.label || 'Comprar agora'}
        </a>
      </div>
    </aside>
  )
}
