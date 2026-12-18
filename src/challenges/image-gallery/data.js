// Drawn as SVG, so the gallery needs no network
const scene = (sky, sun, far, near) =>
  `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
      <rect width="600" height="400" fill="${sky}"/>
      <circle cx="430" cy="110" r="45" fill="${sun}"/>
      <path d="M0 300 150 150 290 290 400 190 600 320V400H0Z" fill="${far}"/>
      <path d="M0 350Q150 270 300 340T600 320V400H0Z" fill="${near}"/>
    </svg>`)}`

export const photos = [
  { src: scene('#9fd3ee', '#fff3b0', '#6b8fa3', '#4b7f52'), alt: 'Mountains at midday' },
  { src: scene('#f7a072', '#ffe08a', '#a1526b', '#5b2a4e'), alt: 'Mountains at sunset' },
  { src: scene('#1c2541', '#f1f1e6', '#3a506b', '#0b132b'), alt: 'Mountains at night' },
  { src: scene('#dfe7ea', '#ffffff', '#b3c2c9', '#f5f8f9'), alt: 'Mountains in snow' },
]
