import { Block, Hint, Intro, productOf, Scene, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export default function ProductCloseups({ settings, model, preview }: Props) {
  const photos = productOf(model)?.images ?? []
  const items = (settings.items as Settings[]).filter((item) => item.image || item.title || item.text)
  if (!items.length) return preview && <Hint>Escreva ao menos um detalhe nos campos da seção.</Hint>

  return (
    <Block settings={settings} name="closeups">
      <div className="wrap">
        <Intro settings={{ eyebrow: settings.eyebrow, title: settings.title }} />
        <ol className="closeups">
          {items.map((item, index) => {
            // A primeira foto já está no topo da página: os detalhes começam pela segunda.
            const photo = item.image?.url ?? (photos.length ? photos[(index + 1) % photos.length].url : null)
            return (
              <li key={index} className="closeup-item">
                <span className="closeup-photo">
                  {photo ? <Image src={photo} alt={item.image?.alt ?? ''} fill sizes="(min-width: 900px) 58vw, 100vw" data-product={item.image ? undefined : true} /> : <Scene kind={index + 2} />}
                </span>
                <div className="closeup-caption">
                  <span className="closeup-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.title && <h3>{item.title}</h3>}
                  {item.text && <p>{item.text}</p>}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Block>
  )
}
