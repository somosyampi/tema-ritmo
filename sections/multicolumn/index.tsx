import type { CSSProperties } from 'react'
import { Actions, Block, Icon, Intro, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Multicolumn({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null
  const columns = Math.min(Number(settings.columns) || 3, items.length)

  return (
    <Block settings={settings} name="multicolumn">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
        <ul className="columns" data-align={settings.align} data-style={settings.style} style={{ '--cols': columns } as CSSProperties}>
          {items.map((item, index) => {
            const body = (
              <>
                {item.icon && (
                  <span className="column-icon">
                    <Icon name={item.icon} />
                  </span>
                )}
                {item.title && <h3>{item.title}</h3>}
                {item.text && <p>{item.text}</p>}
              </>
            )
            return <li key={index}>{item.link ? <Link href={route(item.link, store)}>{body}</Link> : body}</li>
          })}
        </ul>
        <Actions settings={settings} store={store} />
      </div>
    </Block>
  )
}
