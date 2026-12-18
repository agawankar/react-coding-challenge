import useWindowSize from './useWindowSize'

const getDevice = (width) => {
  if (width < 600) return 'phone'
  if (width < 1024) return 'tablet'
  return 'desktop'
}

const UseWindowSizeDemo = () => {
  const { width, height } = useWindowSize()

  return (
    <>
      <p>Resize the window to see these change.</p>
      <p style={{ fontSize: 28 }}>{`${width} × ${height}`}</p>
      <p>This is a {getDevice(width)} width.</p>
    </>
  )
}

export default UseWindowSizeDemo
