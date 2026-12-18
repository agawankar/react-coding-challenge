import { useEffect, useState } from 'react'

const CODE = 'MONSOON25'

const CopyToClipboard = () => {
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 2000)
    return () => clearTimeout(timer)
  }, [status])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CODE)
      setStatus('copied')
    } catch {
      // The browser can refuse, for example on a page without https
      setStatus('failed')
    }
  }

  return (
    <>
      <p>
        Discount code: <code>{CODE}</code>
      </p>
      <button type="button" onClick={handleCopy}>{status === 'copied' ? 'Copied' : 'Copy code'}</button>
      {status === 'failed' && <p role="alert">Copying did not work. Select the code instead.</p>}
    </>
  )
}

export default CopyToClipboard
