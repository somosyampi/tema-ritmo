import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Fragment, type ReactNode } from 'react'
import { Icon, Rich, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import { SIZE_ID, sizeRows } from '../size-table'

export const PHOTO_SIZES = '(min-width: 1000px) 60vw, 100vw'
const STAGE_SIZES = '(min-width: 1000px) 70vw, 100vw'
const MOSAIC_SIZES = '(min-width: 1000px) 28vw, 100vw'
const STRIP_SIZES = '(min-width: 1000px) 40vw, 86vw'
export const THUMB = { width: 72, height: 90 }

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

type Detail = { id: string; title: string; open: boolean; body: ReactNode }

function Details({ details, layout }: { details: Detail[]; layout: string }) {
  if (layout === 'tabs')
    return (
      <div className="info-tabs">
        {details.map((detail, index) => (
          <Fragment key={detail.id}>
            <input type="radio" name="informacoes" id={`info-${detail.id}`} defaultChecked={index === 0} />
            <label htmlFor={`info-${detail.id}`}>{detail.title}</label>
          </Fragment>
        ))}
        {details.map((detail) => (
          <section key={detail.id}>
            <h2>{detail.title}</h2>
            {detail.body}
          </section>
        ))}
      </div>
    )

  return (
    <div className="info-columns">
      {details.map((detail) => (
        <section key={detail.id} className="info-block" data-id={detail.id}>
          <h2>{detail.title}</h2>
          {detail.body}
        </section>
      ))}
    </div>
  )
}

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const trust = (settings.trust as Settings[]).filter((item) => item.text)
  const layout = (model.settings.product_layout as string) || 'stage'
  const chosen = (model.settings.product_gallery as string) || 'stack'
  const gallery = layout === 'strip' ? 'strip' : chosen === 'mosaic' && product.images.length < 3 ? 'stack' : chosen
  const own = gallery !== 'thumbs' && product.images.length > 0
  // Com a galeria do tema, a foto da ProductView fica escondida: com o mesmo `sizes`, o navegador baixa uma só vez a primeira foto.
  const sizes = gallery === 'strip' ? STRIP_SIZES : layout === 'stage' && gallery === 'stack' ? STAGE_SIZES : PHOTO_SIZES
  const info = (settings.info_layout as string) || 'editorial'
  const sizeTable = model.sections.some((section) => section.type === 'size-table' && sizeRows(section.settings).length > 0)
  const details = [
    product.description && { id: 'descricao', title: 'Descrição', open: settings.description_open, body: <Prose html={product.description} /> },
    settings.show_specifications && product.specifications && { id: 'detalhes', title: 'Especificações', open: false, body: <Specs html={product.specifications} /> },
    settings.show_shipping && {
      id: 'entrega',
      title: settings.shipping_title || 'Entrega e trocas',
      open: false,
      body: (
        <div className="prose">
          <Rich value={settings.shipping_text} />
          {store.pages.length > 0 && (
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
  ].filter(Boolean) as Detail[]

  return (
    <div
      id={OFFER_ID}
      className="pdp"
      data-layout={layout}
      data-gallery={gallery}
      data-fit={settings.image_fit}
      data-tiers={settings.tiers_style}
      data-info={info}
      data-count={Math.min(product.images.length, 9)}
    >
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      <div className="pdp-stage">
        {own && (
          // ponytail: a galeria do tema mostra as fotos do produto, não as da variação escolhida; para trocá-las, ela teria de ir para a ProductView.
          <ul className="pdp-media" tabIndex={0} aria-label={`Fotos de ${product.name}`}>
            {product.images.map((image, index) => (
              <li key={image.url}>
                <Image
                  src={image.url}
                  alt={index ? '' : product.name}
                  fill
                  sizes={index ? (gallery === 'mosaic' ? MOSAIC_SIZES : sizes) : sizes}
                  loading={index ? 'lazy' : 'eager'}
                  fetchPriority={index ? undefined : 'high'}
                />
                <span className="pdp-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')} / {String(product.images.length).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ul>
        )}

        <ProductView
          name={product.name}
          brand={settings.show_brand ? product.brand : undefined}
          images={product.images}
          prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
          variations={product.variations}
          skus={product.skus}
          tiers={settings.show_tiers ? product.tiers : []}
          flags={product.flags}
          ratings={settings.show_ratings ? product.rated?.ratings : undefined}
          warranty={settings.show_warranty ? product.warranty : undefined}
          installments={settings.show_installments ? product.installments : undefined}
          cashbacks={settings.show_cashback ? store.cashbacks : []}
          cashbackFormat={settings.cashback_format}
          cashbackThreshold={settings.cashback_threshold}
          cashbackFrom={settings.cashback_from}
          lowStock={settings.low_stock}
          groups={product.groups}
          sizes={sizes}
          thumb={THUMB}
          labels={{
            add: settings.add_label || 'Adicionar ao carrinho',
            ...(settings.tiers_title && { tiers: settings.tiers_title }),
            ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
            ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
          }}
        >
          {sizeTable && settings.size_label && (
            <a href={`#${SIZE_ID}`} className="size-link">
              <Icon name="ruler" />
              {settings.size_label}
            </a>
          )}
          {trust.length > 0 && (
            <ul className="product-trust">
              {trust.map((item, index) => (
                <li key={index}>
                  <Icon name={item.icon} />
                  {item.text}
                </li>
              ))}
            </ul>
          )}
          {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
          {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { eyebrow: settings.kits_title } : undefined} />)}
          {info === 'accordion' && details.length > 0 && (
            <div className="product-details">
              {details.map((detail) => (
                <Accordion key={detail.id} title={detail.title} open={detail.open}>
                  {detail.body}
                </Accordion>
              ))}
            </div>
          )}
        </ProductView>
      </div>

      {info !== 'accordion' && details.length > 0 && (
        <div className="pdp-info">
          <Details details={details} layout={info} />
        </div>
      )}
    </div>
  )
}
