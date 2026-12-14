import { brl } from '@useyampi/store-components/lib/format'
import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { Price } from '@useyampi/store-components/price'
import { Block, FillText, Hint, Icon, productOf, type Props } from '../../src/shared'

export default function OfferManifesto({ settings, model, preview }: Props) {
  const product = productOf(model)
  if (!product || !settings.text) return preview && <Hint>Esta seção mostra o produto da página: use-a no produto ou na landing page.</Hint>
  const { prices } = product
  const parts = (settings.text as string)
    .split(/(\{produto\}|\{preco\})/)
    .map((chunk) => (chunk === '{produto}' ? { text: product.name } : chunk === '{preco}' ? { text: brl(prices.price), mark: true } : { text: chunk }))
  const pix = prices.pix && prices.pix.discount_percent > 0 ? prices.pix : null
  const parcels = prices.installments?.data?.text

  return (
    <Block settings={settings} name="offer-manifesto">
      <div className="manifesto-inner wrap" data-align={settings.align} data-size={settings.size}>
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <p className="manifesto-text fill">
          <FillText parts={parts} />
        </p>
        {(settings.show_price !== false || settings.cta_label) && (
          <div className="offer-line">
            {settings.show_price !== false && (
              <div className="offer-price">
                <Price prices={prices} />
                {(pix || parcels) && (
                  <p className="note">
                    {pix && `${brl(pix.price)} no Pix (${pix.discount_percent}% off)`}
                    {pix && parcels && ' · '}
                    {parcels && `ou ${parcels}`}
                  </p>
                )}
              </div>
            )}
            {settings.cta_label && (
              <a href={`#${OFFER_ID}`} className="button button-buy">
                {settings.cta_label}
                <Icon name="arrow-right" />
              </a>
            )}
          </div>
        )}
      </div>
    </Block>
  )
}
