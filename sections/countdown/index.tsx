import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import { countdownEnd, OFFER_ID } from '@useyampi/store-components/lib/landing'
import { Hint, Icon, productOf, route, Scene, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Countdown({ settings, store, model, preview }: Props) {
  const timer = { mode: settings.mode, ends_at: settings.ends_at, title: settings.timer_label || ' ', ended: settings.ended, ended_text: settings.ended_text }
  const end = countdownEnd(timer, 0)
  if (settings.mode === 'date' && end === null) return preview && <Hint>Escolha a data e a hora do fim da contagem.</Hint>
  // A página em cache pode sair depois do fim: aí é a ilha que esconde a contagem.
  if (settings.mode === 'date' && settings.ended !== 'text' && end !== null && end < Date.now()) return null
  const href = settings.cta_link ? route(settings.cta_link, store) : productOf(model) ? `#${OFFER_ID}` : null

  return (
    <section className="countdown-full" data-scheme={settings.image ? 'overlay' : settings.scheme || 'accent'} data-height={settings.height}>
      <div className="countdown-media">{settings.image ? <Image src={settings.image.url} alt="" fill sizes="100vw" /> : <Scene kind={4} />}</div>
      <div className="countdown-body wrap">
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        {settings.title && <h2>{settings.title}</h2>}
        {settings.text && <p className="lede">{settings.text}</p>}
        <LandingCountdown settings={timer} />
        {settings.cta_label && href && (
          <Link href={href} className="button">
            {settings.cta_label}
            <Icon name="arrow-right" />
          </Link>
        )}
      </div>
    </section>
  )
}
