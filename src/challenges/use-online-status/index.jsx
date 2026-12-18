import useOnlineStatus from './useOnlineStatus'

const UseOnlineStatusDemo = () => {
  const isOnline = useOnlineStatus()

  return (
    <>
      <p role="status" style={{ color: isOnline ? 'green' : 'crimson' }}>
        {isOnline ? 'You are online' : 'You are offline'}
      </p>
      <button type="button" disabled={!isOnline}>Send message</button>
      <p>Turn off your connection to see this change.</p>
    </>
  )
}

export default UseOnlineStatusDemo
