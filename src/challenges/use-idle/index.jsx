import useIdle from './useIdle'

const UseIdleDemo = () => {
  const isIdle = useIdle(3000)

  return (
    <>
      <p role="status" style={styles.status}>{isIdle ? 'Are you still there?' : 'You are active'}</p>
      <p>Leave the mouse and keyboard alone for three seconds.</p>
    </>
  )
}

const styles = {
  status: { margin: 0, fontSize: 24 },
}

export default UseIdleDemo
