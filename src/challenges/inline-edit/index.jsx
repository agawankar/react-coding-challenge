import { useState } from 'react'
import InlineEdit from './InlineEdit'

const InlineEditDemo = () => {
  const [profile, setProfile] = useState({ Name: 'Tara Menon', Role: 'Product designer', City: 'Kochi' })

  return (
    <>
      <p>Choose a value to edit it.</p>
      {Object.entries(profile).map(([label, value]) => (
        <div key={label}>
          {label}:{' '}
          <InlineEdit
            label={label}
            value={value}
            onSave={(newValue) => setProfile({ ...profile, [label]: newValue })}
          />
        </div>
      ))}
    </>
  )
}

export default InlineEditDemo
