import { useState } from 'react'

const steps = [
  {
    title: 'Your details',
    fields: [
      { name: 'name', label: 'Full name', type: 'text' },
      { name: 'email', label: 'Email', type: 'email' },
    ],
  },
  {
    title: 'Delivery address',
    fields: [
      { name: 'street', label: 'Street', type: 'text' },
      { name: 'city', label: 'City', type: 'text' },
    ],
  },
]

const emptyForm = { name: '', email: '', street: '', city: '' }

const MultiStepForm = () => {
  const [stepIndex, setStepIndex] = useState(0)
  const [values, setValues] = useState(emptyForm)
  const step = steps[stepIndex]

  // The browser only submits once the fields on this step are valid
  const handleSubmit = (e) => {
    e.preventDefault()
    setStepIndex((prev) => prev + 1)
  }

  const handleRestart = () => {
    setValues(emptyForm)
    setStepIndex(0)
  }

  if (!step) {
    return (
      <>
        <h2>Order summary</h2>
        {steps
          .flatMap(({ fields }) => fields)
          .map(({ name, label }) => (
            <p key={name}>{`${label}: ${values[name]}`}</p>
          ))}
        <button type="button" onClick={() => setStepIndex((prev) => prev - 1)}>Back</button>{' '}
        <button type="button" onClick={handleRestart}>Start again</button>
      </>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <p>{`Step ${stepIndex + 1} of ${steps.length}`}</p>
      <h2>{step.title}</h2>
      {step.fields.map(({ name, label, type }) => (
        <label key={name} style={styles.field}>
          {label}
          <input
            type={type}
            required
            value={values[name]}
            onChange={(e) => setValues((prev) => ({ ...prev, [name]: e.target.value }))}
          />
        </label>
      ))}
      {stepIndex > 0 && (
        <button type="button" onClick={() => setStepIndex((prev) => prev - 1)}>Back</button>
      )}{' '}
      <button type="submit">Continue</button>
    </form>
  )
}

const styles = {
  field: { display: 'grid', gap: 4, maxWidth: 340, marginBottom: 14 },
}

export default MultiStepForm
