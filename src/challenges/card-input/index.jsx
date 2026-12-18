import { useState } from 'react'
import { CARD_LENGTH, formatCard, isValidCard } from './card'

const CardInput = () => {
  const [digits, setDigits] = useState('')

  const handleChange = (e) => {
    setDigits(e.target.value.replace(/\D/g, '').slice(0, CARD_LENGTH))
  }

  const getMessage = () => {
    if (digits.length < CARD_LENGTH) return `${digits.length} of ${CARD_LENGTH} digits`
    return isValidCard(digits) ? 'This number looks right' : 'Check the number for a typing mistake'
  }

  return (
    <label style={styles.field}>
      Card number
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder="4242 4242 4242 4242"
        value={formatCard(digits)}
        onChange={handleChange}
      />
      <span role="status">{getMessage()}</span>
      <small>This is a demo. Use a made-up number.</small>
    </label>
  )
}

const styles = {
  field: { display: 'grid', gap: 6, maxWidth: 260 },
}

export default CardInput
