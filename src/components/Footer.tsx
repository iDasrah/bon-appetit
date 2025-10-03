const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="font-qwitcher text-4xl mb-4">Bon Appétit</h3>
                        <p className="text-gray-400">
                            La gastronomie française revisitée au cœur de Strasbourg
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-lg mb-4">Navigation</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="#home" className="text-gray-400 hover:text-white transition-colors">
                                    Accueil
                                </a>
                            </li>
                            <li>
                                <a href="#menu" className="text-gray-400 hover:text-white transition-colors">
                                    Menu
                                </a>
                            </li>
                            <li>
                                <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                                    À propos
                                </a>
                            </li>
                            <li>
                                <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-lg mb-4">Rendez-nous visite</h4>
                        <p className="text-gray-400 text-sm">
                            15 Rue de la Mésange<br />
                            67000 Strasbourg<br />
                            03 88 00 00 00
                        </p>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
                    <p>© 2025 Bon Appétit. Tous droits réservés.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer