import type { CSSProperties } from 'react'
import { Block, Intro, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export default function HowTo({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title || item.text)
  if (!items.length) return null

  return (
    <Block settings={settings} name="how-to">
      <div className="wrap">
        <Intro settings={settings} />
        <ol className="steps" data-layout={settings.layout} style={{ '--cols': Math.min(items.length, 4) } as CSSProperties}>
          {items.map((item, index) => (
            <li key={index} className="step">
              {item.image && (
                <span className="step-media">
                  <Image src={item.image.url} alt={item.image.alt ?? ''} fill sizes="(min-width: 900px) 25vw, 80vw" />
                </span>
              )}
              <span className="step-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              {item.title && <h3>{item.title}</h3>}
              {item.text && <p>{item.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </Block>
  )
}
