import HtmlQuestion from '../../components/HtmlQuestion'
import { runPage } from '../../lib/runPage'
import { html } from './solution'

const click = (doc, text) =>
  [...doc.querySelectorAll('button')].find((button) => button.textContent === text).click()

const type = (doc, text) => {
  doc.querySelector('input').value = text
}

const read = (doc) => ({
  notes: [...doc.querySelectorAll('.note')].map((note) => note.textContent),
  editing: [...doc.querySelectorAll('input')].map((input) => input.value),
})

const checks = [
  {
    name: 'Save keeps the change',
    run: (doc) => {
      runPage(doc)
      click(doc, 'Charge the camera')
      type(doc, 'Charge the phone')
      click(doc, 'Save')
      return read(doc)
    },
    expected: { notes: ['Pack an umbrella', 'Charge the phone', 'Download the map'], editing: [] },
  },
  {
    name: 'Cancel drops the change',
    run: (doc) => {
      runPage(doc)
      click(doc, 'Charge the camera')
      type(doc, 'Something else')
      click(doc, 'Cancel')
      return read(doc)
    },
    expected: { notes: ['Pack an umbrella', 'Charge the camera', 'Download the map'], editing: [] },
  },
  {
    name: 'Opening another note drops the first change',
    run: (doc) => {
      runPage(doc)
      click(doc, 'Pack an umbrella')
      type(doc, 'Something else')
      click(doc, 'Download the map')
      return read(doc)
    },
    expected: { notes: ['Pack an umbrella', 'Charge the camera'], editing: ['Download the map'] },
  },
  {
    name: 'An empty note is not saved',
    run: (doc) => {
      runPage(doc)
      click(doc, 'Pack an umbrella')
      type(doc, '  ')
      click(doc, 'Save')
      return read(doc).editing.length
    },
    expected: 1,
  },
]

const EditableNotes = () => (
  <HtmlQuestion
    question="Click a note to edit it in place, with Save and Cancel next to it. Only one note can be edited at a time, and opening another drops unsaved changes. Use plain JavaScript."
    html={html}
    height={260}
    checks={checks}
  />
)

export default EditableNotes
