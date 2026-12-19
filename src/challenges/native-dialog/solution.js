export const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Delete a file</title>
    <style>
      body { margin: 0; padding: 16px; font-family: system-ui; }
      dialog { border: 0; border-radius: 8px; padding: 20px; }
      dialog::backdrop { background: rgb(0 0 0 / 50%); }
    </style>
  </head>
  <body>
    <button type="button" id="open">Delete report.pdf</button>
    <p role="status" id="result"></p>

    <dialog id="confirm" aria-labelledby="confirm-title">
      <h2 id="confirm-title">Delete report.pdf?</h2>
      <p>You cannot undo this.</p>
      <!-- method="dialog" closes the dialog instead of sending the form -->
      <form method="dialog">
        <!-- The safe choice gets the focus -->
        <button value="cancel" autofocus>Cancel</button>
        <button value="delete">Delete</button>
      </form>
    </dialog>

    <script>
      const dialog = document.getElementById('confirm')

      document.getElementById('open').addEventListener('click', () => {
        // Escape keeps the old value, so clear the last answer
        dialog.returnValue = ''
        // showModal, not show: it blocks the page behind and handles Escape
        dialog.showModal()
      })

      // returnValue is the value of the button that was pressed
      dialog.addEventListener('close', () => {
        document.getElementById('result').textContent =
          dialog.returnValue === 'delete' ? 'File deleted' : 'File kept'
      })
    </script>
  </body>
</html>
`
