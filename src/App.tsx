import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import Menu from "./components/Menu.tsx";
import About from "./components/About.tsx";
import Contact from "./components/Contact.tsx";

function App() {

  return (
    <div className="min-h-screen font-merriweather">
        <Navbar />
        <Hero />
        <Menu />
        <About />
        <Contact />
    </div>
  )
}

export default App
