import { useState } from 'react'
import LoginForm from './LoginForm'
import Profile from './Profile'

const LoginAndProfile = () => {
  const [user, setUser] = useState(null)

  // Logging out unmounts Profile, so nothing of it is kept
  return user ? (
    <Profile user={user} onSave={setUser} onLogout={() => setUser(null)} />
  ) : (
    <LoginForm onLogin={setUser} />
  )
}

export default LoginAndProfile
