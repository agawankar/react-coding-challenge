import { useState } from 'react'
import useInterval from './useInterval'

const UseIntervalDemo = () => {
  const [count, setCount] = useState(0)
  const [delay, setDelay] = useState(1000)
  const [isRunning, setIsRunning] = useState(true)

  useInterval(() => setCount(count + 1), isRunning ? delay : null)

  return (
    <>
      <p style={styles.count}>{count}</p>
      <label>
        Every{' '}
        <select value={delay} onChange={(e) => setDelay(Number(e.target.value))}>
          <option value={1000}>second</option>
          <option value={250}>quarter of a second</option>
        </select>
      </label>{' '}
      <button type="button" onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? 'Pause' : 'Resume'}
      </button>
    </>
  )
}

const styles = {
  count: { margin: '0 0 12px', fontSize: 40 },
}

export default UseIntervalDemo
