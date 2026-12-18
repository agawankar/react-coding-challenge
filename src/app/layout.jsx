import Shell from '../components/Shell'
import './globals.css'

export const metadata = {
  title: { default: 'React Coding Challenge', template: '%s | React Coding Challenge' },
  description: 'Small React and JavaScript challenges to practise for machine coding interviews.',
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
