import { Actions, Block, FillText, type Props } from '../../src/shared'

export default function Manifesto({ settings, store }: Props) {
  if (!settings.text) return null

  return (
    <Block settings={settings} name="manifesto">
      <div className="manifesto-inner wrap" data-align={settings.align} data-size={settings.size}>
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <p className="manifesto-text fill">
          <FillText parts={[{ text: settings.text }]} />
        </p>
        {settings.signature && <p className="manifesto-sign">{settings.signature}</p>}
        <Actions settings={settings} store={store} />
      </div>
    </Block>
  )
}
