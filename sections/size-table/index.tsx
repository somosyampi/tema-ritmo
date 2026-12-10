import { Block, Hint, Rich, type Props, type Settings } from '../../src/shared'

export const SIZE_ID = 'medidas'

const cells = (line: string) => line.split(',').map((cell) => cell.trim())

export const sizeRows = (settings: Settings) => (settings.rows as Settings[]).map((row) => row.cells as string).filter(Boolean)

export default function SizeTable({ settings, preview }: Props) {
  const rows = sizeRows(settings)
  if (!rows.length) return preview && <Hint>Escreva as linhas da tabela de medidas, com as medidas reais das suas peças.</Hint>
  const head = cells(settings.columns || '')

  return (
    <Block settings={settings} name="size-table">
      <div id={SIZE_ID} className="size-grid wrap">
        <header className="size-intro">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          <Rich value={settings.text} />
        </header>
        <div className="size-table" tabIndex={0} role="region" aria-label={settings.title || 'Tabela de medidas'}>
          <table>
            {head.some(Boolean) && (
              <thead>
                <tr>
                  {head.map((cell, index) => (
                    <th key={index} scope="col">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  {cells(row).map((cell, column) =>
                    column ? (
                      <td key={column}>{cell}</td>
                    ) : (
                      <th key={column} scope="row">
                        {cell}
                      </th>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {settings.note && <p className="note">{settings.note}</p>}
        </div>
      </div>
    </Block>
  )
}
