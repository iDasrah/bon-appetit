import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import Menu from "./components/Menu.tsx";
import About from "./components/About.tsx";
import Contact from "./components/Contact.tsx";
import Footer from "./components/Footer.tsx";

function App() {

  return (
    <div className="min-h-screen font-merriweather">
        <Navbar />
        <Hero />
        <Menu />
        <About />
        <Contact />
        <Footer />
    </div>
  )
}

export default App
