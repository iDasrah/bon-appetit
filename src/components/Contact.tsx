import {Clock, MapPin, Phone} from "lucide-react";

const Contact = () => {
    return (
        <section id="contact" className="py-20 px-4 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
                    Contactez-nous
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="bg-white p-8 rounded-lg shadow-lg">
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="label">
                                    Nom
                                </label>
                                <input
                                    className="input"
                                    id="name"
                                    type="text"
                                    placeholder="Votre nom"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="label">
                                    Email
                                </label>
                                <input
                                    className="input"
                                    id="email"
                                    type="email"
                                    placeholder="votre@email.com"
                                    required
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="label">
                                    Message
                                </label>
                                <textarea
                                    className="input"
                                    id="message"
                                    rows={5}
                                    placeholder="Votre message..."
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="cursor-pointer w-full bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-400 transition-all duration-200 hover:shadow-lg"
                            >
                                Envoyer
                            </button>
                        </form>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-6">Informations pratiques</h3>
                            <ul className="space-y-6">
                                <li className="info-item">
                                    <MapPin className="info-icon" size={24} />
                                    <div>
                                        <p className="info-title">Adresse</p>
                                        <p className="info-content">15 Rue de la Mésange, 67000 Strasbourg</p>
                                    </div>
                                </li>
                                <li className="info-item">
                                    <Phone className="info-icon" size={24} />
                                    <div>
                                        <p className="info-title">Téléphone</p>
                                        <p className="info-content">03 88 00 00 00</p>
                                    </div>
                                </li>
                                <li className="info-item">
                                    <Clock className="info-icon" size={24} />
                                    <div>
                                        <p className="info-title">Horaires</p>
                                        <p className="info-content">Mardi - Samedi</p>
                                        <p className="info-content">12h-14h / 19h-22h</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Contact