import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ChatWidget from './components/ChatWidget'

export const metadata = {
  title: 'Caring Hands Caregiver | Compassionate In-Home Care',
  description: 'Professional, compassionate in-home care for seniors and individuals with illness. Serving Springfield, VA and surrounding areas.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Navbar />
        {children}
        <Footer />
        <ChatWidget />
      </body>
    </html>
  )
}