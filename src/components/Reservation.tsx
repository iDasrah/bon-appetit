import { Calendar, Check, Clock, Users, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

interface ReservationFormData {
	name: string;
	email: string;
	phone: string;
	date: string;
	time: string;
	guests: string;
}

interface ReservationProps {
	isOpen: boolean;
	onClose: () => void;
}

const Reservation = ({ isOpen, onClose }: ReservationProps) => {
	const [isSubmitted, setIsSubmitted] = useState(false);
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<ReservationFormData>({
		defaultValues: {
			guests: "2",
		},
	});

	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "unset";
		}
		return () => {
			document.body.style.overflow = "unset";
		};
	}, [isOpen]);

	const onSubmit = (_data: ReservationFormData) => {
		setIsSubmitted(true);
		setTimeout(() => {
			setIsSubmitted(false);
			reset();
			onClose();
		}, 3000);
	};

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center">
			<button
				type="button"
				className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-default"
				onClick={onClose}
				aria-label="Fermer le modal"
			/>

			<div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto mx-4 bg-white rounded-2xl shadow-2xl animate-fade-in">
				<button
					type="button"
					onClick={onClose}
					className="absolute top-4 right-4 z-20 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-all"
					aria-label="Fermer"
				>
					<X size={24} />
				</button>

				<div className="p-8">
					<div className="text-center mb-8">
						<h2 className="text-5xl font-qwitcher font-bold text-gray-800 mb-4">
							Réservez votre table
						</h2>
						<p className="text-gray-600 text-lg">
							Vivez une expérience culinaire inoubliable
						</p>
						<p className="text-sm text-gray-400 mt-2 italic">
							(Démonstration non fonctionnelle - site portfolio)
						</p>
					</div>

					{isSubmitted ? (
						<div className="bg-green-50 border-2 border-green-500 rounded-lg p-8 text-center animate-fade-in">
							<div className="flex justify-center mb-4">
								<div className="bg-green-500 rounded-full p-3">
									<Check size={40} className="text-white" />
								</div>
							</div>
							<h3 className="text-2xl font-semibold text-green-800 mb-2">
								Réservation confirmée!
							</h3>
							<p className="text-green-700">
								Merci! Nous avons hâte de vous accueillir.
							</p>
							<p className="text-sm text-green-600 mt-4">
								(Ceci est une simulation - aucune réservation réelle n'a été
								créée)
							</p>
						</div>
					) : (
						<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
							<div className="grid md:grid-cols-2 gap-6">
								<div>
									<label
										htmlFor="name"
										className="block text-gray-700 font-semibold mb-2"
									>
										Nom complet
									</label>
									<input
										type="text"
										id="name"
										{...register("name", { required: "Le nom est requis" })}
										className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.name ? "border-red-500" : "border-gray-300"}`}
										placeholder="Jean Dupont"
									/>
									{errors.name && (
										<p className="text-red-500 text-sm mt-1">
											{errors.name.message}
										</p>
									)}
								</div>

								<div>
									<label
										htmlFor="email"
										className="block text-gray-700 font-semibold mb-2"
									>
										Email
									</label>
									<input
										type="email"
										id="email"
										{...register("email", {
											required: "L'email est requis",
											pattern: {
												value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
												message: "Email invalide",
											},
										})}
										className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.email ? "border-red-500" : "border-gray-300"}`}
										placeholder="jean.dupont@example.com"
									/>
									{errors.email && (
										<p className="text-red-500 text-sm mt-1">
											{errors.email.message}
										</p>
									)}
								</div>

								<div>
									<label
										htmlFor="phone"
										className="block text-gray-700 font-semibold mb-2"
									>
										Téléphone
									</label>
									<input
										type="tel"
										id="phone"
										{...register("phone", {
											required: "Le téléphone est requis",
										})}
										className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.phone ? "border-red-500" : "border-gray-300"}`}
										placeholder="06 12 34 56 78"
									/>
									{errors.phone && (
										<p className="text-red-500 text-sm mt-1">
											{errors.phone.message}
										</p>
									)}
								</div>

								<div>
									<label
										htmlFor="guests"
										className="block text-gray-700 font-semibold mb-2"
									>
										<Users className="inline mr-2" size={18} />
										Nombre de convives
									</label>
									<select
										id="guests"
										{...register("guests")}
										className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
									>
										{[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
											<option key={num} value={num}>
												{num} {num === 1 ? "personne" : "personnes"}
											</option>
										))}
									</select>
								</div>

								<div>
									<label
										htmlFor="date"
										className="block text-gray-700 font-semibold mb-2"
									>
										<Calendar className="inline mr-2" size={18} />
										Date
									</label>
									<input
										type="date"
										id="date"
										{...register("date", { required: "La date est requise" })}
										className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.date ? "border-red-500" : "border-gray-300"}`}
									/>
									{errors.date && (
										<p className="text-red-500 text-sm mt-1">
											{errors.date.message}
										</p>
									)}
								</div>

								<div>
									<label
										htmlFor="time"
										className="block text-gray-700 font-semibold mb-2"
									>
										<Clock className="inline mr-2" size={18} />
										Heure
									</label>
									<select
										id="time"
										{...register("time", { required: "L'heure est requise" })}
										className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${errors.time ? "border-red-500" : "border-gray-300"}`}
									>
										<option value="">Sélectionner une heure</option>
										<option value="12:00">12:00</option>
										<option value="12:30">12:30</option>
										<option value="13:00">13:00</option>
										<option value="13:30">13:30</option>
										<option value="19:00">19:00</option>
										<option value="19:30">19:30</option>
										<option value="20:00">20:00</option>
										<option value="20:30">20:30</option>
										<option value="21:00">21:00</option>
									</select>
									{errors.time && (
										<p className="text-red-500 text-sm mt-1">
											{errors.time.message}
										</p>
									)}
								</div>
							</div>

							<button
								type="submit"
								className="w-full bg-blue-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 transition-all duration-200 hover:scale-105 shadow-lg"
							>
								Confirmer la réservation
							</button>

							<p className="text-center text-sm text-gray-500">
								En soumettant ce formulaire, vous acceptez nos conditions
								générales
							</p>
						</form>
					)}
				</div>
			</div>
		</div>
	);
};

export default Reservation;
