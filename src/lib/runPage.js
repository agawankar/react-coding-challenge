// Runs the script of a parsed page, so checks can click and type in it.
// Globals such as setTimeout can be replaced to control time.
export const runPage = (doc, globals = {}) => {
  const code = doc.querySelector('script').textContent
  new Function('document', ...Object.keys(globals), code)(doc, ...Object.values(globals))
}

// Lets waiting promises finish
export const settle = () => new Promise((resolve) => setTimeout(resolve))
