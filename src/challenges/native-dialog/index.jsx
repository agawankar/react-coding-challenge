import HtmlQuestion from '../../components/HtmlQuestion'
import { html } from './solution'

const checks = [
  { name: 'Starts closed', run: (doc) => doc.querySelector('dialog').hasAttribute('open'), expected: false },
  {
    name: 'The dialog is named by its heading',
    run: (doc) => doc.getElementById(doc.querySelector('dialog').getAttribute('aria-labelledby')).textContent,
    expected: 'Delete report.pdf?',
  },
  {
    name: 'The buttons close it without a script',
    run: (doc) => doc.querySelector('dialog form').getAttribute('method'),
    expected: 'dialog',
  },
  {
    name: 'Focus starts on the safe choice',
    run: (doc) => doc.querySelector('dialog [autofocus]').textContent,
    expected: 'Cancel',
  },
]

const NativeDialog = () => (
  <HtmlQuestion
    question="Ask for confirmation before deleting a file, without a library. Escape should close the dialog, and focus should stay inside it."
    html={html}
    height={300}
    checks={checks}
  />
)

export default NativeDialog
