import HtmlQuestion from '../../components/HtmlQuestion'
import { html } from './solution'

const checks = [
  {
    name: 'Every field has a label',
    run: (doc) => [...doc.querySelectorAll('input')].filter((input) => input.labels.length === 0).length,
    expected: 0,
  },
  {
    name: 'Required fields',
    run: (doc) => [...doc.querySelectorAll('input:required')].map(({ name }) => name),
    expected: ['name', 'email', 'place'],
  },
  {
    name: 'Phones show the right keyboard',
    run: (doc) => ['email', 'phone'].map((id) => doc.getElementById(id).type),
    expected: ['email', 'tel'],
  },
  {
    name: 'The radio buttons are a named group',
    run: (doc) => doc.querySelector('fieldset > legend').textContent,
    expected: 'Where would you like to work?',
  },
  {
    name: 'A bad email is rejected',
    run: (doc) => {
      const email = doc.getElementById('email')
      email.value = 'asha'
      return email.validity.valid
    },
    expected: false,
  },
]

const AccessibleForm = () => (
  <HtmlQuestion
    question="Build a job application form that checks its own fields and works with a keyboard and a screen reader. Let the browser do the validation."
    html={html}
    height={480}
    checks={checks}
  />
)

export default AccessibleForm
