export const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Delivery questions</title>
    <style>
      body { margin: 0; padding: 16px; font-family: system-ui; }
      details { padding: 12px 0; border-bottom: 1px solid #ccc; }
      summary { font-weight: 600; cursor: pointer; }
    </style>
  </head>
  <body>
    <h1>Delivery questions</h1>

    <!-- Sharing a name lets only one be open, like radio buttons -->
    <details name="faq">
      <summary>How long does delivery take?</summary>
      <p>Three to five working days.</p>
    </details>

    <details name="faq">
      <summary>Can I change my address?</summary>
      <p>Yes, until the order has been packed.</p>
    </details>

    <details name="faq">
      <summary>What does delivery cost?</summary>
      <p>It is free above 500 rupees.</p>
    </details>
  </body>
</html>
`
