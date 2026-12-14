import { CartButton } from '@useyampi/store-components/cart'
import type { Category } from '@useyampi/store-components/lib/types'
import { SearchBox } from '@useyampi/store-components/search'
import type { CSSProperties } from 'react'
import { HeaderScroll } from '../../src/islands'
import { Icon, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir carrinho, {count} item', open_other: 'Abrir carrinho, {count} itens' }

function Panel({ category }: { category: Category }) {
  const children = category.children?.data ?? []
  if (!children.length) return null

  return (
    <div className="nav-panel">
      <ul data-long={children.length > 8 || undefined}>
        {children.map((child) => (
          <li key={child.id}>
            <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
          </li>
        ))}
      </ul>
      <Link href={`/categoria/${category.slug}`} className="more">
        Ver tudo em {category.name}
        <Icon name="arrow-right" />
      </Link>
    </div>
  )
}

const step = (index: number) => ({ '--i': index }) as CSSProperties

export default function Header({ settings, store, model }: Props) {
  const global = model.settings
  const style = (global.header_style as string) || 'cinema'
  const sticky = global.header_sticky !== false
  const promotions = settings.promotions !== false ? store.promotions : []
  const pages = settings.pages !== false ? store.pages : []
  const logo = (
    <Link href="/" className="logo">
      {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="260px" loading="eager" /> : <span>{store.name}</span>}
    </Link>
  )

  return (
    <header
      className="site-header"
      data-style={style}
      data-sticky={sticky || undefined}
      data-transparent={global.header_transparent || undefined}
      data-menu={(global.menu_style as string) || 'fullscreen'}
    >
      {style === 'cinema' && sticky && <HeaderScroll />}
      <div className="header-bar">
        <button className="menu-toggle" popoverTarget="menu" aria-label="Abrir menu">
          <span className="burger" aria-hidden="true" />
          <span className="action-word">Menu</span>
        </button>
        {logo}
        <nav className="nav" aria-label="Principal">
          <ul>
            {store.categories.map((category) => (
              <li key={category.id}>
                <Link href={`/categoria/${category.slug}`}>
                  {category.name}
                  {category.children?.data.length ? <Icon name="chevron-down" /> : null}
                </Link>
                <Panel category={category} />
              </li>
            ))}
            {promotions.map((promotion) => (
              <li key={promotion.slug}>
                <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
                  {promotion.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <button className="search-toggle" popoverTarget="busca" aria-label="Buscar">
            <Icon name="search" />
            <span className="action-word">Buscar</span>
          </button>
          <CartButton labels={CART_LABELS} />
        </div>
      </div>

      <div id="busca" popover="auto" className="search-panel">
        <div className="search-inner wrap">
          <p className="eyebrow">Buscar na loja</p>
          <SearchBox
            endpoint={model.searchUrl}
            storeId={store.id}
            complete={settings.search_complete !== false}
            popular={settings.search_popular !== false}
            terms={settings.search_terms?.split('\n')}
            panel="busca"
            labels={{ ...(settings.search_placeholder && { placeholder: settings.search_placeholder }), ...(settings.search_title && { top: settings.search_title }) }}
          />
          <button className="close-button" popoverTarget="busca" popoverTargetAction="hide" aria-label="Fechar busca">
            <Icon name="close" />
          </button>
        </div>
      </div>

      <nav id="menu" popover="auto" className="menu" aria-label="Menu">
        <div className="menu-head">
          <p className="eyebrow">Menu</p>
          <button className="close-button" popoverTarget="menu" popoverTargetAction="hide" aria-label="Fechar menu">
            <span className="action-word">Fechar</span>
            <Icon name="close" />
          </button>
        </div>
        <ol className="menu-list">
          {store.categories.map((category, index) =>
            category.children?.data.length ? (
              <li key={category.id} style={step(index)}>
                <details>
                  <summary>
                    <span className="menu-index">{String(index + 1).padStart(2, '0')}</span>
                    {category.name}
                    <Icon name="chevron-down" />
                  </summary>
                  <ul>
                    <li>
                      <Link href={`/categoria/${category.slug}`}>Ver tudo</Link>
                    </li>
                    {category.children.data.map((child) => (
                      <li key={child.id}>
                        <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ) : (
              <li key={category.id} style={step(index)}>
                <Link href={`/categoria/${category.slug}`}>
                  <span className="menu-index">{String(index + 1).padStart(2, '0')}</span>
                  {category.name}
                </Link>
              </li>
            ),
          )}
          {promotions.map((promotion, index) => (
            <li key={promotion.slug} style={step(store.categories.length + index)}>
              <Link href={`/promocao/${promotion.slug}`} className="nav-sale">
                <span className="menu-index">{String(store.categories.length + index + 1).padStart(2, '0')}</span>
                {promotion.name}
              </Link>
            </li>
          ))}
        </ol>
        {(pages.length > 0 || settings.menu_text) && (
          <div className="menu-foot">
            {pages.length > 0 && (
              <ul className="menu-pages">
                {pages.map((page) => (
                  <li key={page.slug}>
                    <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                  </li>
                ))}
              </ul>
            )}
            {settings.menu_text && <p className="menu-note">{settings.menu_text}</p>}
          </div>
        )}
      </nav>
    </header>
  )
}
