const About = () => {
    return (
        <section id="about" className="py-20 px-4 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Texte */}
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                            À propos
                        </h2>
                        <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                            <p>
                                Depuis 2015, Bon Appétit célèbre la gastronomie française authentique
                                au cœur de Strasbourg. Notre chef et son équipe imaginent des plats
                                qui allient tradition et créativité, en privilégiant les produits locaux
                                et de saison.
                            </p>
                            <p>
                                Nous croyons que la cuisine est un art de vivre, et chaque plat raconte
                                une histoire. Dans notre cadre chaleureux et élégant, nous vous invitons
                                à vivre une expérience culinaire mémorable.
                            </p>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1581349485608-9469926a8e5e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNoZWYlMjBjdWlzaW5lfGVufDB8fDB8fHww"
                            alt="chef en cuisine"
                            className="rounded-lg shadow-xl object-cover w-full h-[500px]"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About