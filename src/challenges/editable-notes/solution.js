export const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Notes</title>
    <style>
      body { margin: 0; padding: 16px; font-family: system-ui; }
      ul { margin: 0; padding: 0; list-style: none; }
      li { display: flex; gap: 8px; margin-bottom: 8px; }
      button, input { padding: 8px 12px; font: inherit; }
      .note { flex: 1; text-align: left; background: #eef2f1; border: 0; border-radius: 6px; cursor: pointer; }
      input { flex: 1; min-width: 0; }
    </style>
  </head>
  <body>
    <h1>Trip notes</h1>
    <ul id="notes"></ul>

    <script>
      const list = document.getElementById('notes')
      const notes = [
        { id: 1, text: 'Pack an umbrella' },
        { id: 2, text: 'Charge the camera' },
        { id: 3, text: 'Download the map' },
      ]
      // One id, not a flag on each note, so two can never be open at once
      let editingId = null

      const edit = (id) => {
        editingId = id
        render()
        list.querySelector('input')?.focus()
      }

      const createButton = (text, onClick) => {
        const button = document.createElement('button')
        button.type = 'button'
        button.textContent = text
        button.addEventListener('click', onClick)
        return button
      }

      const createEditor = (note) => {
        const input = document.createElement('input')
        input.value = note.text
        input.setAttribute('aria-label', 'Edit note')

        const save = () => {
          const text = input.value.trim()
          if (!text) return
          note.text = text
          edit(null)
        }
        const cancel = () => edit(null)

        input.addEventListener('keydown', (event) => {
          if (event.key === 'Enter') save()
          if (event.key === 'Escape') cancel()
        })
        return [input, createButton('Save', save), createButton('Cancel', cancel)]
      }

      // A button, so a note can also be opened with the keyboard
      const createNote = (note) => {
        const button = createButton(note.text, () => edit(note.id))
        button.className = 'note'
        return [button]
      }

      // Unsaved text only lives in the input, so drawing again discards it
      const render = () => {
        list.replaceChildren(
          ...notes.map((note) => {
            const item = document.createElement('li')
            item.append(...(note.id === editingId ? createEditor(note) : createNote(note)))
            return item
          })
        )
      }

      render()
    </script>
  </body>
</html>
`
