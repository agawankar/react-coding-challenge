import { createContext, useContext, useState } from 'react'

const FlagContext = createContext({})

// A flag nobody has defined counts as off, so a typo never shows unfinished work
const useFlag = (name) => useContext(FlagContext)[name] === true

const Feature = ({ name, fallback = null, children }) => (useFlag(name) ? children : fallback)

const Checkout = () => (
  <div style={styles.page}>
    <Feature name="saleBanner">
      <p style={styles.banner}>Summer sale: 20% off</p>
    </Feature>
    <Feature name="quickCheckout" fallback={<button type="button">Go to cart</button>}>
      <button type="button">Buy now</button>
    </Feature>
    <Feature name="notDefined">
      <p>You should never see this</p>
    </Feature>
  </div>
)

const FeatureFlags = () => {
  // In a real app these come from a server, so a feature can be turned off without a release
  const [flags, setFlags] = useState({ saleBanner: true, quickCheckout: false })

  return (
    <FlagContext value={flags}>
      <fieldset style={styles.flags}>
        <legend>Flags</legend>
        {Object.entries(flags).map(([name, isOn]) => (
          <label key={name} style={styles.flag}>
            <input type="checkbox" checked={isOn} onChange={() => setFlags({ ...flags, [name]: !isOn })} />
            {name}
          </label>
        ))}
      </fieldset>
      <Checkout />
    </FlagContext>
  )
}

const styles = {
  flags: { border: '1px solid #ddd', borderRadius: 6 },
  flag: { display: 'block', padding: '4px 0' },
  page: { marginTop: 16, padding: 16, background: '#f1f4f3', borderRadius: 6 },
  banner: { margin: '0 0 12px', padding: 10, background: '#fff1b8', borderRadius: 6 },
}

export default FeatureFlags
