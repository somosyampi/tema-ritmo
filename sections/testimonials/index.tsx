import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Intro, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

type Quote = { rating: number; message: string; name: string; detail: string | null; product: { name: string; slug: string } | null }

const EXAMPLES: Quote[] = [1, 2, 3].map(() => ({ rating: 5, message: 'O depoimento de quem comprou aparece aqui, com a nota que deu à loja.', name: 'Nome do cliente', detail: 'Cidade', product: null }))

export default function Testimonials({ settings, preview }: Props) {
  const written = (settings.items as Settings[]).filter((item) => item.quote).map((item): Quote => ({ rating: Number(item.rating) || 0, message: item.quote, name: item.name || '', detail: item.detail, product: null }))
  const reviews = (settings.reviews as ReviewValue[]).map((review): Quote => ({ rating: review.rating, message: review.message, name: review.name, detail: null, product: review.product }))
  const quotes = [...reviews, ...written]
  const shown = quotes.length || !preview ? quotes : EXAMPLES
  if (!shown.length) return null
  const marquee = settings.layout !== 'grid'
  const card = (quote: Quote, key: string, copy: boolean) => (
    <li key={key} className="quote" aria-hidden={copy || undefined} data-copy={copy || undefined}>
      {settings.stars !== false && quote.rating > 0 && <Rating value={quote.rating} />}
      <blockquote>{quote.message}</blockquote>
      <p className="quote-by">
        <strong>{quote.name}</strong>
        {quote.detail && <span>{quote.detail}</span>}
        {quote.product && (
          <Link href={`/produto/${quote.product.slug}`} tabIndex={copy ? -1 : undefined}>
            {quote.product.name}
          </Link>
        )}
      </p>
    </li>
  )
  // Cada metade do letreiro precisa cobrir a tela: com poucos depoimentos, eles se repetem.
  const repeat = Math.ceil(5 / shown.length)
  const half = (copy: boolean) => Array.from({ length: repeat }, (_, round) => shown.map((quote, index) => card(quote, `${round}-${index}`, copy || round > 0))).flat()

  return (
    <Block settings={settings} name="testimonials">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
      </div>
      {marquee ? (
        <div className="quotes-marquee" style={{ '--speed': settings.speed === 'normal' ? '56s' : '90s' } as CSSProperties}>
          <div className="marquee-track">
            <ul className="quotes">{half(false)}</ul>
            <ul className="quotes quotes-copy" aria-hidden="true">
              {half(true)}
            </ul>
          </div>
        </div>
      ) : (
        <div className="wrap">
          <ul className="quotes" data-layout="grid" style={{ '--cols': Math.min(3, shown.length) } as CSSProperties}>
            {shown.map((quote, index) => card(quote, String(index), false))}
          </ul>
        </div>
      )}
    </Block>
  )
}
