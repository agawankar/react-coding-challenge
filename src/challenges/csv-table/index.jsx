import { useState } from 'react'
import { parseCsv } from './parseCsv'

const sample = `Title,Author,Year
"Salt, Smoke and Rain",Ines Duarte,2019
The Long Field,Kabir Anand,2022
"A House Called ""Home""",Mei Lin,2015`

const CsvTable = () => {
  const [text, setText] = useState(sample)
  const [header = [], ...rows] = parseCsv(text)

  return (
    <>
      <textarea
        rows={6}
        aria-label="CSV"
        spellCheck={false}
        style={styles.input}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <table style={styles.table}>
        <thead>
          <tr>
            {header.map((cell, index) => (
              <th key={index} style={styles.cell}>{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, index) => (
                <td key={index} style={styles.cell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

const styles = {
  input: { display: 'block', width: '100%', marginBottom: 16, fontFamily: 'monospace' },
  table: { borderCollapse: 'collapse' },
  cell: { padding: '6px 12px', border: '1px solid #ccc', textAlign: 'left' },
}

export default CsvTable
