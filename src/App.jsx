import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Story from './components/Story'
import Stats from './components/Stats'
import Gallery from './components/Gallery'
import Collabs from './components/Collabs'
import Socials from './components/Socials'
import Contact from './components/Contact'
import ChatWidget from './components/ChatWidget'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Story />
      <Stats />
      <Gallery />
      <Collabs />
      <Socials />
      <Contact />
      <Footer />
      <ChatWidget />
    </div>
  )
}
