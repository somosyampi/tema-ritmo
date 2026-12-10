import { Block, Hint, type Props } from '../../src/shared'
import Image from '../../src/shims/image'

export default function BeforeAfter({ settings, preview }: Props) {
  const { before, after } = settings
  if (!before || !after) return preview && <Hint>Escolha a imagem do antes e a do depois, no mesmo enquadramento.</Hint>
  const sizes = '(min-width: 900px) 55vw, 100vw'

  return (
    <Block settings={settings} name="before-after">
      <div className="ba-grid wrap" data-media={settings.media_position}>
        <div className="ba" data-ratio={settings.ratio}>
          <figure className="ba-before">
            <Image src={before.url} alt={before.alt || settings.before_label || ''} fill sizes={sizes} />
            <figcaption>{settings.before_label}</figcaption>
          </figure>
          <div className="ba-clip">
            <figure className="ba-after">
              <Image src={after.url} alt={after.alt || settings.after_label || ''} fill sizes={sizes} />
              <figcaption>{settings.after_label}</figcaption>
            </figure>
          </div>
        </div>
        <div className="ba-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.text && <p className="lede">{settings.text}</p>}
          {settings.note && <p className="note">{settings.note}</p>}
        </div>
      </div>
    </Block>
  )
}
