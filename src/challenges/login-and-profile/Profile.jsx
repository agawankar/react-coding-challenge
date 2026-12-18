import { useState } from 'react'

const Profile = ({ user, onSave, onLogout }) => {
  // A copy to edit. null while the profile is only being shown.
  const [draft, setDraft] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(draft)
    setDraft(null)
  }

  if (draft) {
    return (
      <form onSubmit={handleSubmit}>
        {['name', 'city'].map((field) => (
          <label key={field} style={styles.field}>
            {field === 'name' ? 'Name' : 'City'}
            <input
              type="text"
              required
              value={draft[field]}
              onChange={(e) => setDraft({ ...draft, [field]: e.target.value })}
            />
          </label>
        ))}
        <button type="submit">Save</button>{' '}
        <button type="button" onClick={() => setDraft(null)}>Cancel</button>
      </form>
    )
  }

  return (
    <>
      <h2 style={styles.name}>{user.name}</h2>
      <p>{user.city}</p>
      <button type="button" onClick={() => setDraft(user)}>Edit profile</button>{' '}
      <button type="button" onClick={onLogout}>Log out</button>
    </>
  )
}

const styles = {
  name: { marginTop: 0 },
  field: { display: 'grid', gap: 4, maxWidth: 320, marginBottom: 12 },
}

export default Profile
