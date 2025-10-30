import { useState } from "react";
import About from "./components/About.tsx";
import Contact from "./components/Contact.tsx";
import Footer from "./components/Footer.tsx";
import Hero from "./components/Hero.tsx";
import Menu from "./components/Menu.tsx";
import Navbar from "./components/Navbar.tsx";
import Reservation from "./components/Reservation.tsx";

function App() {
	const [isReservationOpen, setIsReservationOpen] = useState(false);

	return (
		<div className="min-h-screen font-merriweather">
			<Navbar onReserveClick={() => setIsReservationOpen(true)} />
			<Hero onReserveClick={() => setIsReservationOpen(true)} />
			<Menu />
			<About />
			<Contact />
			<Footer />
			<Reservation
				isOpen={isReservationOpen}
				onClose={() => setIsReservationOpen(false)}
			/>
		</div>
	);
}

export default App;
