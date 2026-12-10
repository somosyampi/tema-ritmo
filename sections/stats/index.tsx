import type { CSSProperties } from 'react'
import { Block, Hint, Intro, type Props, type Settings } from '../../src/shared'

export default function Stats({ settings, preview }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.value)
  if (!items.length) return preview && <Hint>Escreva os números da loja nos campos da seção, com a fonte de cada um.</Hint>

  return (
    <Block settings={settings} name="stats">
      <div className="wrap">
        <Intro settings={settings} center={settings.align === 'center'} />
        <dl className="stats-list" data-align={settings.align} style={{ '--cols': items.length } as CSSProperties}>
          {items.map((item, index) => (
            <div key={index}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
        {settings.note && <p className="stats-note note">{settings.note}</p>}
      </div>
    </Block>
  )
}
