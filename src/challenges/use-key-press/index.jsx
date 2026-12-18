import useKeyPress from './useKeyPress'

const keys = ['a', 's', 'd', 'Shift']

const Key = ({ name }) => {
  const isPressed = useKeyPress(name)
  return (
    <kbd
      aria-label={`${name} is ${isPressed ? 'down' : 'up'}`}
      style={{ ...styles.key, backgroundColor: isPressed ? 'gold' : 'white' }}
    >
      {name}
    </kbd>
  )
}

const UseKeyPressDemo = () => (
  <>
    <p>Hold down any of these keys. You can hold several at once.</p>
    <div style={styles.keys}>
      {keys.map((name) => (
        <Key key={name} name={name} />
      ))}
    </div>
  </>
)

const styles = {
  keys: { display: 'flex', gap: 10 },
  key: { padding: '14px 20px', border: '2px solid #888', borderRadius: 6, fontSize: 18 },
}

export default UseKeyPressDemo
