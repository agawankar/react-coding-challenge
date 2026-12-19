import Shell from '../components/Shell'
import { SITE_URL } from '../lib/site'
import './globals.css'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'React and JavaScript Interview Questions with Solutions',
  description:
    'Free React, JavaScript and HTML machine coding interview questions with live demos, solutions and source code.',
}

const RootLayout = ({ children }) => (
  <html lang="en">
    {/* Browser extensions such as ColorZilla add attributes to body before React loads */}
    <body suppressHydrationWarning>
      <Shell>{children}</Shell>
    </body>
  </html>
)

export default RootLayout
