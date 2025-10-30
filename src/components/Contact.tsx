import { Check, Clock, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface ContactFormData {
	name: string;
	email: string;
	message: string;
}

const Contact = () => {
	const [isSubmitted, setIsSubmitted] = useState(false);
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<ContactFormData>();

	const onSubmit = (_data: ContactFormData) => {
		setIsSubmitted(true);
		setTimeout(() => {
			setIsSubmitted(false);
			reset();
		}, 3000);
	};

	return (
		<section id="contact" className="py-20 px-4 bg-gray-50">
			<div className="max-w-7xl mx-auto">
				<h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
					Contactez-nous
				</h2>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
					<div className="bg-white p-8 rounded-lg shadow-lg">
						{isSubmitted ? (
							<div className="bg-green-50 border-2 border-green-500 rounded-lg p-8 text-center animate-fade-in">
								<div className="flex justify-center mb-4">
									<div className="bg-green-500 rounded-full p-3">
										<Check size={40} className="text-white" />
									</div>
								</div>
								<h3 className="text-2xl font-semibold text-green-800 mb-2">
									Message envoyé!
								</h3>
								<p className="text-green-700">
									Merci pour votre message. Nous vous répondrons bientôt.
								</p>
								<p className="text-sm text-green-600 mt-4">
									(Ceci est une simulation - aucun message réel n'a été envoyé)
								</p>
							</div>
						) : (
							<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
								<div>
									<label htmlFor="name" className="label">
										Nom
									</label>
									<input
										className={`input ${errors.name ? "border-red-500" : ""}`}
										id="name"
										type="text"
										placeholder="Votre nom"
										{...register("name", { required: "Le nom est requis" })}
									/>
									{errors.name && (
										<p className="text-red-500 text-sm mt-1">
											{errors.name.message}
										</p>
									)}
								</div>

								<div>
									<label htmlFor="email" className="label">
										Email
									</label>
									<input
										className={`input ${errors.email ? "border-red-500" : ""}`}
										id="email"
										type="email"
										placeholder="votre@email.com"
										{...register("email", {
											required: "L'email est requis",
											pattern: {
												value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
												message: "Email invalide",
											},
										})}
									/>
									{errors.email && (
										<p className="text-red-500 text-sm mt-1">
											{errors.email.message}
										</p>
									)}
								</div>

								<div>
									<label htmlFor="message" className="label">
										Message
									</label>
									<textarea
										className={`input ${errors.message ? "border-red-500" : ""}`}
										id="message"
										rows={5}
										placeholder="Votre message..."
										{...register("message", {
											required: "Le message est requis",
											minLength: {
												value: 10,
												message:
													"Le message doit contenir au moins 10 caractères",
											},
										})}
									/>
									{errors.message && (
										<p className="text-red-500 text-sm mt-1">
											{errors.message.message}
										</p>
									)}
								</div>

								<button
									type="submit"
									className="cursor-pointer w-full bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all duration-200 hover:shadow-lg hover:scale-105"
								>
									Envoyer
								</button>
							</form>
						)}
					</div>

					<div className="space-y-8">
						<div>
							<h3 className="text-2xl font-bold text-gray-800 mb-6">
								Informations pratiques
							</h3>
							<ul className="space-y-6">
								<li className="info-item">
									<MapPin className="info-icon" size={24} />
									<div>
										<p className="info-title">Adresse</p>
										<p className="info-content">
											15 Rue de la Mésange, 67000 Strasbourg
										</p>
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
	);
};
export default Contact;
