export const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Job application</title>
    <style>
      body { margin: 0; padding: 16px; font-family: system-ui; }
      form { display: grid; gap: 14px; max-width: 360px; }
      label { display: block; }
      input:not([type='radio']) { box-sizing: border-box; width: 100%; padding: 8px; font: inherit; }
      small { color: #555; }
    </style>
  </head>
  <body>
    <form id="application">
      <div>
        <!-- for and id connect the two. A placeholder is not a label. -->
        <label for="name">Full name</label>
        <input id="name" name="name" autocomplete="name" required>
      </div>

      <div>
        <label for="email">Email</label>
        <input id="email" name="email" type="email" autocomplete="email" required>
      </div>

      <div>
        <label for="phone">Phone</label>
        <!-- tel, not number: a phone number is not something to add up -->
        <input id="phone" name="phone" type="tel" autocomplete="tel"
          pattern="[0-9]{10}" title="10 digits" aria-describedby="phone-hint">
        <small id="phone-hint">Optional. 10 digits, no spaces.</small>
      </div>

      <!-- The legend is read out with each option -->
      <fieldset>
        <legend>Where would you like to work?</legend>
        <label><input type="radio" name="place" value="office" required> Office</label>
        <label><input type="radio" name="place" value="home"> Home</label>
      </fieldset>

      <button type="submit">Apply</button>
      <p role="status" id="message"></p>
    </form>

    <script>
      // submit only fires once every field is valid
      document.getElementById('application').addEventListener('submit', (event) => {
        event.preventDefault()
        document.getElementById('message').textContent = 'Application sent'
      })
    </script>
  </body>
</html>
`
