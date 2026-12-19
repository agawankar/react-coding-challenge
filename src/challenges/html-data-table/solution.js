export const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Sales</title>
    <style>
      body { margin: 0; padding: 16px; font-family: system-ui; }
      table { border-collapse: collapse; }
      caption { margin-bottom: 8px; font-weight: 600; text-align: left; }
      th, td { padding: 8px 14px; border: 1px solid #ccc; }
      th { text-align: left; }
      td { text-align: right; }
    </style>
  </head>
  <body>
    <table>
      <!-- caption names the table, and has to come first -->
      <caption>Units sold in 2026</caption>
      <thead>
        <tr>
          <th scope="col">Product</th>
          <th scope="col">January to March</th>
          <th scope="col">April to June</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <!-- scope="row" makes this the heading of its row -->
          <th scope="row">Laptop</th>
          <td>120</td>
          <td>150</td>
        </tr>
        <tr>
          <th scope="row">Phone</th>
          <td>300</td>
          <td>280</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">Total</th>
          <td>420</td>
          <td>430</td>
        </tr>
      </tfoot>
    </table>
  </body>
</html>
`
