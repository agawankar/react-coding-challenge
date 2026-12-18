// Stands in for a server. Real passwords never belong in front-end code.
export const DEMO_ACCOUNT = { username: 'demo', password: 'react123' }

const profile = { name: 'Demo User', city: 'Bengaluru' }

export const logIn = (username, password) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === DEMO_ACCOUNT.username && password === DEMO_ACCOUNT.password) resolve(profile)
      else reject(new Error('The username or password is wrong'))
    }, 600)
  })
