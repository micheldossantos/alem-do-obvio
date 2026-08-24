import Header from '../components/Header'
import Hero from '../components/Hero'
import About from '../components/About'
import Journey from '../components/Journey'
import Resources from '../components/Resources'
import Updates from '../components/Updates'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Journey />
        <Resources />
        <Updates />
        <CTA />
      </main>

      <Footer />
    </>
  )
}

export default Home