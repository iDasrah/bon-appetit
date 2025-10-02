import {Menu, X} from "lucide-react";
import {useEffect, useState} from "react";

const links = [
    {
        href: '#home',
        text: 'Accueil',
    },
    {
        href: '#menu',
        text: 'Menu',
    },
    {
        href: '#about',
        text: 'À propos',
    },
    {
        href: '#contact',
        text: 'Contact',
    }
]

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState<boolean>(false);
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }

        window.addEventListener('scroll', handleScroll)

        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 p-4 font-primary ${isScrolled ? "bg-white shadow-lg text-black" : "bg-transparent text-white"} flex items-center justify-between md:text-lg transition-all duration-200`}>
            <a href="#home" className="font-qwitcher text-5xl link lg:text-6xl">Bon Appétit</a>
            <ul className="hidden md:flex md:gap-4">
                {links.map((link, index) => (
                    <li key={index}>
                        <a className="link" href={link.href}>{link.text}</a>
                    </li>
                ))}
            </ul>
            <a href="#book" className="hidden transition-all duration-200 md:px-3 md:py-1 md:hover:bg-blue-400 md:block md:rounded-full md:bg-blue-500 md:text-white lg:px-6 lg:py-2">Réserver</a>
            <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden"
            >
                {isMenuOpen ? <X size={32} strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
            </button>

            {
                isMenuOpen && (
                    <div className={`absolute top-full left-0 right-0 ${isScrolled && "bg-white"} shadow-lg md:hidden transform transition-all duration-200 origin-top animate-fade-in`}>
                        <ul className="flex flex-col p-4">
                            {links.map((link, index) => (
                                <li key={index} className="py-2">
                                    <a
                                        className="link block w-full text-center"
                                        href={link.href}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {link.text}
                                    </a>
                                </li>
                            ))}
                            <li className="py-2">
                                <a
                                    href="#book"
                                    className="block w-full text-center px-4 py-2 bg-blue-500 text-white rounded-full"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Réserver
                                </a>
                            </li>
                        </ul>
                    </div>
                )
            }
        </nav>
    )
}
export default Navbar
