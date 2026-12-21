import './globals.css'

export const metadata = { title: 'Family Photos', description: 'Our family holidays' }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="top"><a href="/">Family Photos</a></header>
        <main>{children}</main>
      </body>
    </html>
  )
}
