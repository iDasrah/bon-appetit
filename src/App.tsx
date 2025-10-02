import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import Menu from "./components/Menu.tsx";

function App() {

  return (
    <div className="min-h-screen font-merriweather">
        <Navbar />
        <Hero />
        <Menu />
    </div>
  )
}

export default App
