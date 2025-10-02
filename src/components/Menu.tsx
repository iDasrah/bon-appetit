const menuCategories = [
    {
        category: "Entrées",
        dishes: [
            {
                name: "Foie Gras Maison",
                description: "Foie gras mi-cuit accompagné de confiture de figues et pain toasté",
                price: "22€",
                image: "https://images.unsplash.com/photo-1673912401286-28ca0dbd17fd?q=80&w=1342&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            },
            {
                name: "Tartare de Saumon",
                description: "Saumon frais mariné aux agrumes, avocat et coriandre",
                price: "18€",
                image: "https://images.radio-canada.ca/v1/alimentation/recette/16x9/tartare-de-saumon.jpg"
            }
        ]
    },
    {
        category: "Plats",
        dishes: [
            {
                name: "Bœuf Bourguignon",
                description: "Viande mijotée au vin rouge, légumes de saison et pommes grenailles",
                price: "28€",
                image: "https://www.chapoutier.com/media/cache//JOURNAL/Recettes/b/o/boeuf_bourguignon_1400x600.png"
            },
            {
                name: "Saumon en Croûte",
                description: "Filet de saumon frais enrobé de pâte feuilletée, sauce hollandaise",
                price: "26€",
                image: "https://cdn.pratico-pratiques.com/app/uploads/sites/2/2018/08/29094532/saumon-en-croute-de-parmesan.jpeg"
            },
            {
                name: "Risotto aux Cèpes",
                description: "Riz crémeux aux champignons des bois, copeaux de parmesan",
                price: "24€",
                image: "https://resize.elle.fr/original/var/plain_site/storage/images/elle-a-table/recettes-de-cuisine/risotto-aux-cepes-2034374/12215172-11-fre-FR/Risotto-aux-cepes.jpg"
            }
        ]
    },
    {
        category: "Desserts",
        dishes: [
            {
                name: "Tarte Tatin",
                description: "Pommes caramélisées sur pâte sablée, servie avec glace vanille",
                price: "12€",
                image: "https://assets.afcdn.com/recipe/20180503/79001_w1024h1024c1cx2880cy1920.jpg"
            },
            {
                name: "Fondant au Chocolat",
                description: "Cœur coulant au chocolat noir, crème anglaise et fruits rouges",
                price: "11€",
                image: "https://images.unsplash.com/photo-1617305855058-336d24456869?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            }
        ]
    }
]

const Menu = () => {
    return (
        <section id="menu" className="py-20 px-4 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Notre Menu</h2>

                {menuCategories.map((category, categoryIndex) => (
                    <div key={categoryIndex} className="mb-16">
                        <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                            {category.category}
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {category.dishes.map((dish, dishIndex) => (
                                <div key={dishIndex} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                    <img
                                        src={dish.image}
                                        alt={dish.name}
                                        className="w-full h-72 object-cover"
                                    />
                                    <div className="p-6">
                                        <div className="flex justify-between items-start mb-3">
                                            <h4 className="text-xl font-bold text-gray-800">{dish.name}</h4>
                                            <span className="text-xl font-bold text-orange-600">{dish.price}</span>
                                        </div>
                                        <p className="text-gray-600 text-sm leading-relaxed">{dish.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
export default Menu
