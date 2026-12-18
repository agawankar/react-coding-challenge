const colors = { string: 'green', number: 'blue', boolean: 'purple' }

const JsonNode = ({ name, value }) => {
  const isBranch = typeof value === 'object' && value !== null

  if (!isBranch) {
    return (
      <div style={styles.node}>
        {name}: <span style={{ color: colors[typeof value] ?? 'grey' }}>{JSON.stringify(value)}</span>
      </div>
    )
  }

  // Arrays work here too, with their positions as keys
  const entries = Object.entries(value)
  const size = Array.isArray(value) ? `[${entries.length}]` : `{${entries.length}}`

  return (
    <details open style={styles.node}>
      <summary>{`${name} ${size}`}</summary>
      {entries.map(([key, child]) => (
        <JsonNode key={key} name={key} value={child} />
      ))}
    </details>
  )
}

const styles = {
  node: { paddingLeft: 16 },
}

export default JsonNode
