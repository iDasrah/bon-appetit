const Hero = () => {
    return (
        <section id="home" className="h-screen relative flex items-center justify-center">
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="hero section background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50"></div>
            </div>
            <div className="relative z-10 text-center flex flex-col items-center">
                <h1 className="text-6xl font-qwitcher text-white mb-0.5 font-bold md:mb-2 md:text-8xl">Bon Appétit</h1>
                <p className="text-2xl text-white mb-4 md:mb-10 md:text-3xl">La gastronomie française revisitée</p>
                <div className="flex gap-4 items-center">
                    <a href="#menu" className="cursor-pointer transition-all duration-200 bg-white px-8 py-3 rounded-full font-semibold hover:bg-gray-100 hover:scale-105">
                        Voir le menu
                    </a>
                    <a href="#book" className="cursor-pointer transition-all duration-200 border-2 border-white text-white px-8 py-3 rounded-full hover:bg-white hover:text-black hover:scale-105">
                        Réserver
                    </a>
                </div>
            </div>
        </section>
    )
}
export default Hero
