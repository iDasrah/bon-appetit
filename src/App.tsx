import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import Menu from "./components/Menu.tsx";
import About from "./components/About.tsx";

function App() {

  return (
    <div className="min-h-screen font-merriweather">
        <Navbar />
        <Hero />
        <Menu />
        <About />
    </div>
  )
}

export default App
