import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct, Prices } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Model, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { EXAMPLE_IMAGE, type Settings } from './shared'
import Image from './shims/image'
import Link from './shims/link'

const LABELS = { add: 'Adicionar {name} ao carrinho' }

const cardSizes = (columns = 4, mobile = 2) => `(min-width: 1000px) ${Math.round(100 / columns)}vw, (min-width: 700px) 34vw, ${Math.round(100 / mobile)}vw`

export function payment({ payment_methods }: Store) {
  const card = payment_methods.find((method) => method.type === 'credit_card')?.installments as { interest_free?: number; min_value?: number | string } | null | undefined
  return {
    pix: payment_methods.find((method) => method.type === 'pix')?.discount_percent ?? 0,
    parcels: card?.interest_free ?? 0,
    minParcel: Number(card?.min_value) || 0,
  }
}

type Payment = ReturnType<typeof payment>

// A vitrine não traz o Pix nem as parcelas de cada produto: sem eles, valem a regra de Pix e a de parcelamento da loja.
export function pixPrice(prices: Prices, { pix }: Payment) {
  if (prices.pix) return prices.pix.discount_percent > 0 && prices.pix.price < prices.price ? prices.pix.price : null
  return pix > 0 ? Math.round(prices.price * (100 - pix)) / 100 : null
}

export function parcelText(prices: Prices, { parcels, minParcel }: Payment) {
  const text = prices.installments?.data?.text
  if (text) return text
  const count = Math.min(parcels, minParcel > 0 ? Math.floor(prices.price / minParcel) : parcels)
  return count > 1 ? `${count}x de ${brl(prices.price / count)} sem juros` : null
}

type CardProps = { product: CardProduct; global: Settings; pay: Payment; sizes: string; eager?: boolean }

function Card({ product, global, pay, sizes, eager = false }: CardProps) {
  const prices = product.prices.data
  const [photo, back] = product.images.data
  const quick = global.quick_buy !== false ? quickBuySku(product) : null
  const off = prices.has_promotion && prices.percent_discount >= 1
  const pix = global.card_pix !== false ? pixPrice(prices, pay) : null
  const parcels = global.card_installments !== false ? parcelText(prices, pay) : null
  const sold = product.blocked_sale === true

  return (
    <li className="card" data-sold={sold || undefined}>
      <Link href={`/produto/${product.slug}`} className="card-link">
        <span className="card-media">
          {photo && <Image src={photo.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />}
          {/* Fica com display: none até o hover: com loading="lazy", o navegador só a pede quando aparece. */}
          {back && global.card_hover !== false && <Image className="card-back" src={back.url} alt="" fill sizes={sizes} loading="lazy" />}
          <span className="card-badges">
            {off && <span className="badge badge-sale">−{Math.round(prices.percent_discount)}%</span>}
            {sold && <span className="badge">Esgotado</span>}
            <Flags flags={product.flags?.data} />
          </span>
        </span>
        <div className="card-body">
          <span className="card-name">{product.name}</span>
          {product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} labels={{ count_one: '({count})', count_other: '({count})' }} /> : null}
          <Price prices={prices} />
          {(pix || parcels) && (
            <p className="card-terms">
              {pix && (
                <span className="card-pix">
                  <strong>{brl(pix)}</strong> no Pix
                </span>
              )}
              {parcels && <span>{parcels}</span>}
            </p>
          )}
        </div>
      </Link>
      {quick && !sold && <QuickBuy skuId={quick} name={product.name} labels={LABELS} />}
    </li>
  )
}

type GridProps = { products: CardProduct[]; model: Model; layout?: string; columns?: number; mobile?: number; eager?: number }

export function Products({ products, model, layout = 'grid', columns = 4, mobile = 2, eager = 0 }: GridProps) {
  const sizes = cardSizes(columns, mobile)
  const rail = layout === 'rail'
  const pay = payment(model.store)
  const list = (
    <ul
      className={rail ? 'products rail' : 'products'}
      data-layout={layout}
      data-card={model.settings.card_style || 'overlay'}
      data-fit={model.settings.card_fit || 'contain'}
      style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': mobile } as CSSProperties}
      tabIndex={rail ? 0 : undefined}
      aria-label={rail ? 'Produtos' : undefined}
    >
      {products.map((product, index) => (
        <Card key={product.id} product={product} global={model.settings} pay={pay} sizes={sizes} eager={index < eager} />
      ))}
    </ul>
  )

  return rail ? <div className="rail-frame">{list}</div> : list
}

export function ExampleProducts({ count = 4, columns = 4, model }: { count?: number; columns?: number; model: Model }) {
  return (
    <ul className="products" data-layout="grid" data-card={model.settings.card_style || 'overlay'} style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': 2 } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <span className="card-link">
            <span className="card-media">
              <img className="example" src={EXAMPLE_IMAGE} alt="" />
            </span>
            <span className="card-body">
              <span className="card-name">Nome do produto</span>
              <span className="price">
                <span>R$ 0,00</span>
              </span>
            </span>
          </span>
        </li>
      ))}
    </ul>
  )
}
