import { Video } from '@useyampi/store-components/video'
import { Block, Hint, Intro, Scene, type Props } from '../../src/shared'

export default function VideoSection({ settings, preview }: Props) {
  if (!settings.url && !preview) return null

  return (
    <Block settings={settings} name="video-block">
      <div className="wrap">
        <Intro settings={settings} center />
      </div>
      <div className="video-frame" data-width={settings.width} data-ratio={settings.ratio}>
        {settings.url ? (
          <Video url={settings.url} title={settings.title ?? ''} sizes={settings.width === 'full' ? '100vw' : '(min-width: 1100px) 1040px, 100vw'} labels={{ play: 'Assistir ao vídeo' }} />
        ) : (
          <>
            <div className="video video-example">
              <Scene kind={2} />
            </div>
            <Hint>Cole o endereço de um vídeo do YouTube no campo da seção.</Hint>
          </>
        )}
      </div>
    </Block>
  )
}
