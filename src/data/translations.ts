// src/data/translations.ts
export type LocStr = { es: string; en: string; fr: string };

// ──────────────────────────────────────────────────────────
// SECTORES
// ──────────────────────────────────────────────────────────
export const T_SECTORS: Record<string, { name: LocStr; description: LocStr }> = {
  restaurantes: {
    name: { es: "Restaurantes", en: "Restaurants", fr: "Restaurants" },
    description: { es: "Comida, cafés y bebidas", en: "Food, cafés and drinks", fr: "Cuisine, cafés et boissons" },
  },
  servicios: {
    name: { es: "Servicios", en: "Services", fr: "Services" },
    description: { es: "Profesionales y establecimientos", en: "Professionals and establishments", fr: "Professionnels et établissements" },
  },
  tiendas: {
    name: { es: "Tiendas", en: "Shops", fr: "Boutiques" },
    description: { es: "Comercio y productos", en: "Commerce and products", fr: "Commerce et produits" },
  },
};

// ──────────────────────────────────────────────────────────
// MONEDAS E IDIOMAS
// ──────────────────────────────────────────────────────────
export const T_CURRENCIES: Record<string, LocStr> = {
  XAF: { es: "Franco CFA", en: "CFA Franc", fr: "Franc CFA" },
  EUR: { es: "Euro", en: "Euro", fr: "Euro" },
  USD: { es: "Dólar", en: "Dollar", fr: "Dollar" },
};

export const T_LANGUAGES: Record<string, LocStr> = {
  es: { es: "Español", en: "Spanish", fr: "Espagnol" },
  fr: { es: "Francés", en: "French", fr: "Français" },
  en: { es: "Inglés", en: "English", fr: "Anglais" },
};

// ──────────────────────────────────────────────────────────
// CATEGORÍAS
// ──────────────────────────────────────────────────────────
export const T_CATEGORIES: Record<string, LocStr> = {
  "Cafetería": { es: "Cafetería", en: "Café", fr: "Café" },
  "Comida local": { es: "Comida local", en: "Local food", fr: "Cuisine locale" },
  "Pizzería": { es: "Pizzería", en: "Pizzeria", fr: "Pizzeria" },
  "Mariscos": { es: "Mariscos", en: "Seafood", fr: "Fruits de mer" },
  "Mediterráneo": { es: "Mediterráneo", en: "Mediterranean", fr: "Méditerranéen" },
  "Asadero": { es: "Asadero", en: "Grill", fr: "Grillades" },
  "Africana": { es: "Africana", en: "African", fr: "Africaine" },
  "Comida internacional": { es: "Comida internacional", en: "International food", fr: "Cuisine internationale" },
  "Spa": { es: "Spa", en: "Spa", fr: "Spa" },
  "Barbería": { es: "Barbería", en: "Barbershop", fr: "Barbier" },
  "Salud": { es: "Salud", en: "Health", fr: "Santé" },
  "Gimnasio": { es: "Gimnasio", en: "Gym", fr: "Salle de sport" },
  "Hotel": { es: "Hotel", en: "Hotel", fr: "Hôtel" },
  "Cosmética": { es: "Cosmética", en: "Cosmetics", fr: "Cosmétique" },
  "Electrónica": { es: "Electrónica", en: "Electronics", fr: "Électronique" },
  "Ropa": { es: "Ropa", en: "Clothing", fr: "Vêtements" },
  "Ferretería": { es: "Ferretería", en: "Hardware store", fr: "Quincaillerie" },
  "Supermercado": { es: "Supermercado", en: "Supermarket", fr: "Supermarché" },
  "Peluquería": { es: "Peluquería", en: "Hair salon", fr: "Salon de coiffure" },
};

// ──────────────────────────────────────────────────────────
// NEGOCIOS (name + description)
// ──────────────────────────────────────────────────────────
export const T_BUSINESSES: Record<string, { name?: LocStr; description?: LocStr }> = {
  "cafe-malabo": {
    name: { es: "Café Malabo", en: "Malabo Coffee", fr: "Café Malabo" },
    description: {
      es: "Café de especialidad y repostería casera en el centro de Malabo.",
      en: "Specialty coffee and homemade pastries in the heart of Malabo.",
      fr: "Café de spécialité et pâtisseries maison au cœur de Malabo.",
    },
  },
  "restaurante-ngolo": {
    name: { es: "Restaurante Ngolo", en: "Ngolo Restaurant", fr: "Restaurant Ngolo" },
    description: {
      es: "Los mejores platos típicos de Guinea Ecuatorial preparados con recetas tradicionales.",
      en: "The best traditional Equatoguinean dishes prepared with traditional recipes.",
      fr: "Les meilleurs plats traditionnels de Guinée Équatoriale préparés avec des recettes traditionnelles.",
    },
  },
  "la-terraza-malabo": {
    name: { es: "La Terraza de Malabo", en: "Malabo Terrace", fr: "La Terrasse de Malabo" },
    description: {
      es: "Cocina mediterránea con vistas al mar desde nuestra terraza.",
      en: "Mediterranean cuisine with sea views from our terrace.",
      fr: "Cuisine méditerranéenne avec vue sur la mer depuis notre terrasse.",
    },
  },
  "pizzeria-bella-malabo": {
    name: { es: "Pizzería Bella Malabo", en: "Bella Malabo Pizzeria", fr: "Pizzeria Bella Malabo" },
    description: {
      es: "Pizza artesanal con masa madre y horno de leña.",
      en: "Artisanal pizza with sourdough and wood-fired oven.",
      fr: "Pizza artisanale à la pâte mère et four à bois.",
    },
  },
  "marisqueria-del-puerto": {
    name: { es: "Marisquería del Puerto", en: "Port Seafood", fr: "Marisquerie du Port" },
    description: {
      es: "Marisco fresco del día traído directamente del puerto de Malabo.",
      en: "Fresh seafood of the day brought directly from Malabo's port.",
      fr: "Fruits de mer frais du jour, directement du port de Malabo.",
    },
  },
  "spa-malabo": {
    name: { es: "Spa Malabo", en: "Malabo Spa", fr: "Spa Malabo" },
    description: {
      es: "Masajes relajantes y tratamientos de belleza con productos naturales.",
      en: "Relaxing massages and beauty treatments with natural products.",
      fr: "Massages relaxants et soins de beauté avec des produits naturels.",
    },
  },
  "barberia-el-rey": {
    name: { es: "Barbería El Rey", en: "The King Barbershop", fr: "Barbier Le Roi" },
    description: {
      es: "Cortes clásicos y modernos, afeitado con toalla caliente.",
      en: "Classic and modern haircuts, hot towel shave.",
      fr: "Coupes classiques et modernes, rasage à la serviette chaude.",
    },
  },
  "clinica-bioko": {
    name: { es: "Clínica Bioko", en: "Bioko Clinic", fr: "Clinique Bioko" },
    description: {
      es: "Atención médica general y especialidades.",
      en: "General medical care and specialties.",
      fr: "Soins médicaux généraux et spécialités.",
    },
  },
  "gimnasio-fitness-malabo": {
    name: { es: "Fitness Malabo", en: "Malabo Fitness", fr: "Fitness Malabo" },
    description: {
      es: "Entrenamiento personalizado, pesas y clases dirigidas.",
      en: "Personalized training, weights, and group classes.",
      fr: "Entraînement personnalisé, musculation et cours collectifs.",
    },
  },
  "belleza-ngolo": {
    name: { es: "Belleza Ngolo", en: "Ngolo Beauty", fr: "Beauté Ngolo" },
    description: {
      es: "Productos naturales de cuidado facial y corporal. Pide por WhatsApp.",
      en: "Natural facial and body care products. Order via WhatsApp.",
      fr: "Produits naturels de soin du visage et du corps. Commandez via WhatsApp.",
    },
  },
  "tech-malabo": {
    name: { es: "Tech Malabo", en: "Malabo Tech", fr: "Tech Malabo" },
    description: {
      es: "Venta de smartphones, laptops y accesorios tecnológicos.",
      en: "Sale of smartphones, laptops, and tech accessories.",
      fr: "Vente de smartphones, ordinateurs portables et accessoires technologiques.",
    },
  },
  "la-casa-de-la-moda": {
    name: { es: "La Casa de la Moda", en: "The Fashion House", fr: "La Maison de la Mode" },
    description: {
      es: "Ropa moderna y tradicional para hombre y mujer.",
      en: "Modern and traditional clothing for men and women.",
      fr: "Vêtements modernes et traditionnels pour hommes et femmes.",
    },
  },
  "pizzeria-continental": {
    name: { es: "Pizzería Continental", en: "Continental Pizzeria", fr: "Pizzeria Continental" },
    description: {
      es: "Auténtica pizza italiana hecha en horno de leña.",
      en: "Authentic Italian pizza made in a wood-fired oven.",
      fr: "Authentique pizza italienne cuite au four à bois.",
    },
  },
  "restaurante-bata-beach": {
    name: { es: "Restaurante Bata Beach", en: "Bata Beach Restaurant", fr: "Restaurant Bata Beach" },
    description: {
      es: "Marisco fresco con vistas al mar desde nuestra terraza.",
      en: "Fresh seafood with sea views from our terrace.",
      fr: "Fruits de mer frais avec vue sur la mer depuis notre terrasse.",
    },
  },
  "el-rincon-del-sabor": {
    name: { es: "El Rincón del Sabor", en: "The Flavor Corner", fr: "Le Coin des Saveurs" },
    description: {
      es: "Cocina tradicional de Guinea Ecuatorial en un ambiente familiar.",
      en: "Traditional Equatoguinean cuisine in a family atmosphere.",
      fr: "Cuisine traditionnelle de Guinée Équatoriale dans une ambiance familiale.",
    },
  },
  "asadero-la-brasa": {
    name: { es: "Asadero La Brasa", en: "La Brasa Grill", fr: "Grill La Brasa" },
    description: {
      es: "Carnes a la parrilla con el auténtico sabor ahumado.",
      en: "Grilled meats with authentic smoky flavor.",
      fr: "Viandes grillées avec une authentique saveur fumée.",
    },
  },
  "estilo-bata": {
    name: { es: "Estilo Bata", en: "Bata Style", fr: "Style Bata" },
    description: {
      es: "Cortes, color y tratamientos capilares con cita previa.",
      en: "Cuts, color, and hair treatments by appointment.",
      fr: "Coupes, coloration et traitements capillaires sur rendez-vous.",
    },
  },
  "fitness-bata": {
    name: { es: "Fitness Bata", en: "Bata Fitness", fr: "Fitness Bata" },
    description: {
      es: "Entrenamiento personalizado, pesas y clases dirigidas.",
      en: "Personalized training, weights, and group classes.",
      fr: "Entraînement personnalisé, musculation et cours collectifs.",
    },
  },
  "hotel-bata-beach": {
    name: { es: "Hotel Bata Beach", en: "Bata Beach Hotel", fr: "Hôtel Bata Beach" },
    description: {
      es: "Habitaciones con vistas al mar y restaurante propio.",
      en: "Rooms with sea views and an on-site restaurant.",
      fr: "Chambres avec vue sur la mer et restaurant sur place.",
    },
  },
  "ferreteria-bata": {
    name: { es: "Ferretería Bata", en: "Bata Hardware Store", fr: "Quincaillerie Bata" },
    description: {
      es: "Todo para la construcción y el hogar.",
      en: "Everything for construction and home.",
      fr: "Tout pour la construction et la maison.",
    },
  },
  "supermercado-central": {
    name: { es: "Supermercado Central", en: "Central Supermarket", fr: "Supermarché Central" },
    description: {
      es: "Alimentos, bebidas y productos de limpieza.",
      en: "Food, drinks, and cleaning products.",
      fr: "Aliments, boissons et produits de nettoyage.",
    },
  },
  "restaurante-mongomo": {
    name: { es: "Restaurante Mongomo", en: "Mongomo Restaurant", fr: "Restaurant Mongomo" },
    description: {
      es: "Platos típicos y carnes a la brasa.",
      en: "Traditional dishes and grilled meats.",
      fr: "Plats traditionnels et viandes grillées.",
    },
  },
  "moda-mongomo": {
    name: { es: "Moda Mongomo", en: "Mongomo Fashion", fr: "Mode Mongomo" },
    description: {
      es: "Ropa y calzado para toda la familia.",
      en: "Clothing and footwear for the whole family.",
      fr: "Vêtements et chaussures pour toute la famille.",
    },
  },
  "farmacia-mongomo": {
    name: { es: "Farmacia Mongomo", en: "Mongomo Pharmacy", fr: "Pharmacie Mongomo" },
    description: {
      es: "Medicamentos y productos de parafarmacia.",
      en: "Medicines and parapharmacy products.",
      fr: "Médicaments et produits de parapharmacie.",
    },
  },
  "cafeteria-ebebiyin": {
    name: { es: "Cafetería Ebebiyín", en: "Ebebiyín Café", fr: "Café Ebebiyín" },
    description: {
      es: "Desayunos y meriendas en el centro de la ciudad.",
      en: "Breakfast and snacks in the city center.",
      fr: "Petits-déjeuners et collations au centre-ville.",
    },
  },
  "restaurante-camerunes": {
    name: { es: "Restaurante Camerunés", en: "Cameroonian Restaurant", fr: "Restaurant Camerounais" },
    description: {
      es: "Sabores de África Central con recetas tradicionales.",
      en: "Central African flavors with traditional recipes.",
      fr: "Saveurs d'Afrique centrale avec des recettes traditionnelles.",
    },
  },
  "hotel-frontera": {
    name: { es: "Hotel Frontera", en: "Border Hotel", fr: "Hôtel Frontière" },
    description: {
      es: "Alojamiento cómodo en la frontera con Camerún.",
      en: "Comfortable accommodation on the Cameroon border.",
      fr: "Hébergement confortable à la frontière camerounaise.",
    },
  },
  "restaurante-la-paz": {
    name: { es: "Restaurante La Paz", en: "La Paz Restaurant", fr: "Restaurant La Paz" },
    description: {
      es: "Cocina fusión en un ambiente elegante.",
      en: "Fusion cuisine in an elegant setting.",
      fr: "Cuisine fusion dans un cadre élégant.",
    },
  },
  "clinica-paz": {
    name: { es: "Clínica Ciudad Paz", en: "Ciudad Paz Clinic", fr: "Clinique Ciudad Paz" },
    description: {
      es: "Centro médico moderno con especialistas.",
      en: "Modern medical center with specialists.",
      fr: "Centre médical moderne avec spécialistes.",
    },
  },
  "tech-ciudad-paz": {
    name: { es: "Tech Ciudad Paz", en: "Ciudad Paz Tech", fr: "Tech Ciudad Paz" },
    description: {
      es: "Equipos informáticos y reparación de móviles.",
      en: "Computer equipment and phone repair.",
      fr: "Équipements informatiques et réparation de téléphones.",
    },
  },
  "supermercado-djibloho": {
    name: { es: "Supermercado Djibloho", en: "Djibloho Supermarket", fr: "Supermarché Djibloho" },
    description: {
      es: "Productos importados y nacionales.",
      en: "Imported and domestic products.",
      fr: "Produits importés et nationaux.",
    },
  },
};

// ──────────────────────────────────────────────────────────
// ITEMS (platos, servicios, productos)
// ──────────────────────────────────────────────────────────
export const T_ITEMS: Record<string, { name?: LocStr; description?: LocStr }> = {
  // Café Malabo
  "cm1": {
    name: { es: "Café con leche", en: "Latte", fr: "Café au lait" },
    description: { es: "Espresso doble con leche cremosa", en: "Double espresso with creamy milk", fr: "Espresso double avec lait crémeux" },
  },
  "cm2": {
    name: { es: "Capuchino especial", en: "Special cappuccino", fr: "Cappuccino spécial" },
    description: { es: "Con canela y cacao espolvoreado", en: "With cinnamon and cocoa sprinkled on top", fr: "Avec cannelle et cacao saupoudrés" },
  },
  "cm3": {
    name: { es: "Croissant de mantequilla", en: "Butter croissant", fr: "Croissant au beurre" },
    description: { es: "Recién horneado cada mañana", en: "Freshly baked every morning", fr: "Cuit frais chaque matin" },
  },
  "cm4": {
    name: { es: "Tarta de zanahoria", en: "Carrot cake", fr: "Gâteau aux carottes" },
    description: { es: "Con frosting de queso crema", en: "With cream cheese frosting", fr: "Avec glaçage au fromage frais" },
  },
  "cm5": {
    name: { es: "Tostada con aguacate", en: "Avocado toast", fr: "Tartine à l'avocat" },
    description: { es: "Pan de masa madre, aguacate y huevo poché", en: "Sourdough bread, avocado, and poached egg", fr: "Pain au levain, avocat et œuf poché" },
  },
  "cm6": {
    name: { es: "Zumo natural de naranja", en: "Fresh orange juice", fr: "Jus d'orange frais" },
    description: { es: "Recién exprimido", en: "Freshly squeezed", fr: "Fraîchement pressé" },
  },
  "cm7": {
    name: { es: "Smoothie de mango", en: "Mango smoothie", fr: "Smoothie à la mangue" },
    description: { es: "Con yogur griego y miel", en: "With Greek yogurt and honey", fr: "Avec yaourt grec et miel" },
  },
  "cm8": {
    name: { es: "Bocadillo de pollo", en: "Chicken sandwich", fr: "Sandwich au poulet" },
    description: { es: "Con lechuga, tomate y mayonesa casera", en: "With lettuce, tomato, and homemade mayonnaise", fr: "Avec laitue, tomate et mayonnaise maison" },
  },

  // Restaurante Ngolo
  "rn1": {
    name: { es: "Pepesup de pescado", en: "Fish pepesup", fr: "Pepesup de poisson" },
    description: { es: "Pescado fresco en salsa de tomate y especias locales", en: "Fresh fish in tomato and local spice sauce", fr: "Poisson frais en sauce tomate et épices locales" },
  },
  "rn2": {
    name: { es: "Pollo a la moambe", en: "Moambe chicken", fr: "Poulet à la moambe" },
    description: { es: "Pollo guisado en salsa de palma con arroz", en: "Palm sauce stewed chicken with rice", fr: "Poulet mijoté à la sauce de palme avec riz" },
  },
  "rn3": {
    name: { es: "Pescado a la plancha", en: "Grilled fish", fr: "Poisson grillé" },
    description: { es: "Pescado del día con limón y hierbas", en: "Fish of the day with lemon and herbs", fr: "Poisson du jour avec citron et herbes" },
  },
  "rn4": {
    name: { es: "Arroz con bogavante", en: "Lobster rice", fr: "Riz au homard" },
    description: { es: "Arroz caldoso con bogavante fresco", en: "Soupy rice with fresh lobster", fr: "Riz liquide avec homard frais" },
  },
  "rn5": {
    name: { es: "Sopa de pescado", en: "Fish soup", fr: "Soupe de poisson" },
    description: { es: "Caldo tradicional con pescado y verduras", en: "Traditional broth with fish and vegetables", fr: "Bouillon traditionnel avec poisson et légumes" },
  },
  "rn6": {
    name: { es: "Yuca con salsa", en: "Cassava with sauce", fr: "Manioc avec sauce" },
    description: { es: "Yuca hervida con salsa de tomate y cebolla", en: "Boiled cassava with tomato and onion sauce", fr: "Manioc bouilli avec sauce tomate et oignon" },
  },
  "rn7": {
    name: { es: "Plátano frito", en: "Fried plantain", fr: "Banane plantain frite" },
    description: { es: "Plátano maduro frito, guarnición perfecta", en: "Fried ripe plantain, perfect side dish", fr: "Banane plantain mûre frite, accompagnement parfait" },
  },
  "rn8": {
    name: { es: "Brochetas de ternera", en: "Beef skewers", fr: "Brochettes de bœuf" },
    description: { es: "Con pimientos y cebolla a la parrilla", en: "With grilled peppers and onion", fr: "Avec poivrons et oignons grillés" },
  },
  "rn9": {
    name: { es: "Camarones al ajillo", en: "Garlic shrimp", fr: "Crevettes à l'ail" },
    description: { es: "Camarones salteados con ajo y perejil", en: "Shrimp sautéed with garlic and parsley", fr: "Crevettes sautées à l'ail et au persil" },
  },
  "rn10": {
    name: { es: "Ensalada tropical", en: "Tropical salad", fr: "Salade tropicale" },
    description: { es: "Lechuga, mango, aguacate y aderezo de lima", en: "Lettuce, mango, avocado, and lime dressing", fr: "Laitue, mangue, avocat et vinaigrette au citron vert" },
  },
  "rn11": {
    name: { es: "Flan de coco", en: "Coconut flan", fr: "Flan à la noix de coco" },
    description: { es: "Postre cremoso de coco y caramelo", en: "Creamy coconut and caramel dessert", fr: "Dessert crémeux à la noix de coco et au caramel" },
  },
  "rn12": {
    name: { es: "Cerveza local", en: "Local beer", fr: "Bière locale" },
    description: { es: "Cerveza fría de Guinea", en: "Cold Guinean beer", fr: "Bière guinéenne froide" },
  },

  // La Terraza
  "lt1": {
    name: { es: "Paella de marisco", en: "Seafood paella", fr: "Paella aux fruits de mer" },
    description: { es: "Arroz con gambas, mejillones y calamar", en: "Rice with shrimp, mussels, and squid", fr: "Riz avec crevettes, moules et calamars" },
  },
  "lt2": {
    name: { es: "Pulpo a la gallega", en: "Galician octopus", fr: "Poulpe à la galicienne" },
    description: { es: "Con patata, pimentón y aceite de oliva", en: "With potato, paprika, and olive oil", fr: "Avec pomme de terre, paprika et huile d'olive" },
  },
  "lt3": {
    name: { es: "Ensalada griega", en: "Greek salad", fr: "Salade grecque" },
    description: { es: "Tomate, pepino, feta, olivas y orégano", en: "Tomato, cucumber, feta, olives, and oregano", fr: "Tomate, concombre, feta, olives et origan" },
  },
  "lt4": {
    name: { es: "Hummus con pan pita", en: "Hummus with pita bread", fr: "Houmous avec pain pita" },
    description: { es: "Hummus casero con aceite de oliva", en: "Homemade hummus with olive oil", fr: "Houmous maison à l'huile d'olive" },
  },
  "lt5": {
    name: { es: "Lubina al horno", en: "Baked sea bass", fr: "Bar au four" },
    description: { es: "Entera con patatas y limón", en: "Whole with potatoes and lemon", fr: "Entier avec pommes de terre et citron" },
  },
  "lt6": {
    name: { es: "Tarta de queso", en: "Cheesecake", fr: "Gâteau au fromage" },
    description: { es: "Estilo vasco, con mermelada de frutos rojos", en: "Basque style, with berry jam", fr: "Style basque, avec confiture de fruits rouges" },
  },
  "lt7": {
    name: { es: "Vino blanco (copa)", en: "White wine (glass)", fr: "Vin blanc (verre)" },
    description: { es: "Albariño español", en: "Spanish Albariño", fr: "Albariño espagnol" },
  },

  // Pizzería Bella Malabo
  "pb1": {
    name: { es: "Pizza Margarita", en: "Margherita pizza", fr: "Pizza Margherita" },
    description: { es: "Tomate San Marzano, mozzarella fresca y albahaca", en: "San Marzano tomato, fresh mozzarella, and basil", fr: "Tomate San Marzano, mozzarella fraîche et basilic" },
  },
  "pb2": {
    name: { es: "Pizza Pepperoni", en: "Pepperoni pizza", fr: "Pizza Pepperoni" },
    description: { es: "Pepperoni picante y mozzarella", en: "Spicy pepperoni and mozzarella", fr: "Pepperoni épicé et mozzarella" },
  },
  "pb3": {
    name: { es: "Pizza Cuatro Quesos", en: "Four cheese pizza", fr: "Pizza quatre fromages" },
    description: { es: "Mozzarella, gorgonzola, parmesano y provolone", en: "Mozzarella, gorgonzola, parmesan, and provolone", fr: "Mozzarella, gorgonzola, parmesan et provolone" },
  },
  "pb4": {
    name: { es: "Pizza Prosciutto", en: "Prosciutto pizza", fr: "Pizza Prosciutto" },
    description: { es: "Jamón serrano, rúcula y parmesano", en: "Serrano ham, arugula, and parmesan", fr: "Jambon serrano, roquette et parmesan" },
  },
  "pb5": {
    name: { es: "Pizza Vegetariana", en: "Vegetarian pizza", fr: "Pizza végétarienne" },
    description: { es: "Pimiento, champiñón, cebolla y aceituna", en: "Pepper, mushroom, onion, and olive", fr: "Poivron, champignon, oignon et olive" },
  },
  "pb6": {
    name: { es: "Pizza Calzone", en: "Calzone pizza", fr: "Pizza Calzone" },
    description: { es: "Cerrada con ricotta y jamón", en: "Closed with ricotta and ham", fr: "Fermée avec ricotta et jambon" },
  },
  "pb7": {
    name: { es: "Focaccia de ajo", en: "Garlic focaccia", fr: "Focaccia à l'ail" },
    description: { es: "Con romero y aceite de oliva", en: "With rosemary and olive oil", fr: "Avec romarin et huile d'olive" },
  },
  "pb8": {
    name: { es: "Tiramisú", en: "Tiramisu", fr: "Tiramisu" },
    description: { es: "Postre italiano con mascarpone y café", en: "Italian dessert with mascarpone and coffee", fr: "Dessert italien avec mascarpone et café" },
  },

  // Marisquería
  "mp1": {
    name: { es: "Gambas al ajillo", en: "Garlic shrimp", fr: "Crevettes à l'ail" },
    description: { es: "Salteadas con ajo, guindilla y aceite", en: "Sautéed with garlic, chili, and oil", fr: "Sautées avec ail, piment et huile" },
  },
  "mp2": {
    name: { es: "Langostinos a la plancha", en: "Grilled prawns", fr: "Gambas grillées" },
    description: { es: "Con mantequilla de ajo y limón", en: "With garlic butter and lemon", fr: "Avec beurre à l'ail et citron" },
  },
  "mp3": {
    name: { es: "Pulpo a la brasa", en: "Grilled octopus", fr: "Poulpe grillé" },
    description: { es: "Con patata confitada y pimentón", en: "With confit potato and paprika", fr: "Avec pomme de terre confite et paprika" },
  },
  "mp4": {
    name: { es: "Mejillones en salsa", en: "Mussels in sauce", fr: "Moules en sauce" },
    description: { es: "Al vapor con vino blanco y perejil", en: "Steamed with white wine and parsley", fr: "À la vapeur avec vin blanc et persil" },
  },
  "mp5": {
    name: { es: "Calamares fritos", en: "Fried calamari", fr: "Calamars frits" },
    description: { es: "Rebozados con limón", en: "Breaded with lemon", fr: "Panés avec citron" },
  },
  "mp6": {
    name: { es: "Pescado del día", en: "Fish of the day", fr: "Poisson du jour" },
    description: { es: "Entero a la sal con guarnición", en: "Whole salt-baked with side dish", fr: "Entier au sel avec accompagnement" },
  },
  "mp7": {
    name: { es: "Arroz negro", en: "Black rice", fr: "Riz noir" },
    description: { es: "Con calamar y tinta de calamar", en: "With squid and squid ink", fr: "Avec calamar et encre de seiche" },
  },
  "mp8": {
    name: { es: "Ceviche tropical", en: "Tropical ceviche", fr: "Ceviche tropical" },
    description: { es: "Pescado fresco en leche de coco y lima", en: "Fresh fish in coconut milk and lime", fr: "Poisson frais au lait de coco et citron vert" },
  },

  // Spa Malabo
  "sm1": {
    name: { es: "Masaje relajante 60min", en: "Relaxing massage 60min", fr: "Massage relaxant 60min" },
    description: { es: "Aceites esenciales y presión suave", en: "Essential oils and gentle pressure", fr: "Huiles essentielles et pression douce" },
  },
  "sm2": {
    name: { es: "Masaje descontracturante 90min", en: "Deep tissue massage 90min", fr: "Massage décontracturant 90min" },
    description: { es: "Presión profunda en zonas tensas", en: "Deep pressure on tense areas", fr: "Pression profonde sur les zones tendues" },
  },
  "sm3": {
    name: { es: "Facial hidratante", en: "Hydrating facial", fr: "Soin du visage hydratant" },
    description: { es: "Limpieza, exfoliación y mascarilla", en: "Cleansing, exfoliation, and mask", fr: "Nettoyage, gommage et masque" },
  },
  "sm4": {
    name: { es: "Manicura + pedicura", en: "Manicure + pedicure", fr: "Manucure + pédicure" },
    description: { es: "Completo con esmaltado semipermanente", en: "Complete with semi-permanent polish", fr: "Complet avec vernis semi-permanent" },
  },

  // Barbería El Rey
  "br1": {
    name: { es: "Corte de pelo clásico", en: "Classic haircut", fr: "Coupe de cheveux classique" },
  },
  "br2": {
    name: { es: "Afeitado con toalla caliente", en: "Hot towel shave", fr: "Rasage à la serviette chaude" },
  },
  "br3": {
    name: { es: "Corte + barba", en: "Haircut + beard", fr: "Coupe + barbe" },
  },
  "br4": {
    name: { es: "Diseño de cejas", en: "Eyebrow design", fr: "Design des sourcils" },
  },

  // Clínica Bioko
  "cb1": {
    name: { es: "Consulta general", en: "General consultation", fr: "Consultation générale" },
  },
  "cb2": {
    name: { es: "Consulta pediátrica", en: "Pediatric consultation", fr: "Consultation pédiatrique" },
  },
  "cb3": {
    name: { es: "Análisis de sangre", en: "Blood test", fr: "Analyse de sang" },
  },
  "cb4": {
    name: { es: "Ecografía", en: "Ultrasound", fr: "Échographie" },
  },

  // Fitness Malabo
  "fm1": {
    name: { es: "Mensualidad completa", en: "Full monthly pass", fr: "Abonnement mensuel complet" },
    description: { es: "Acceso ilimitado a todas las áreas", en: "Unlimited access to all areas", fr: "Accès illimité à toutes les zones" },
  },
  "fm2": {
    name: { es: "Entrenador personal (sesión)", en: "Personal trainer (session)", fr: "Coach personnel (séance)" },
  },
  "fm3": {
    name: { es: "Clase de yoga (sesión)", en: "Yoga class (session)", fr: "Cours de yoga (séance)" },
  },

  // Belleza Ngolo
  "bn1": { name: { es: "Aceite de argán 100ml", en: "Argan oil 100ml", fr: "Huile d'argan 100ml" } },
  "bn2": { name: { es: "Crema hidratante facial", en: "Hydrating face cream", fr: "Crème hydratante pour le visage" } },
  "bn3": { name: { es: "Jabón de karité", en: "Shea butter soap", fr: "Savon au karité" } },
  "bn4": { name: { es: "Sérum de vitamina C", en: "Vitamin C serum", fr: "Sérum à la vitamine C" } },
  "bn5": { name: { es: "Mascarilla de arcilla", en: "Clay mask", fr: "Masque à l'argile" } },

  // Tech Malabo
  "tm1": { name: { es: "Auriculares Bluetooth", en: "Bluetooth headphones", fr: "Écouteurs Bluetooth" } },
  "tm2": { name: { es: "Cargador rápido 20W", en: "Fast charger 20W", fr: "Chargeur rapide 20W" } },
  "tm3": { name: { es: "Funda protectora iPhone", en: "iPhone protective case", fr: "Coque de protection iPhone" } },
  "tm4": { name: { es: "Power bank 10000mAh", en: "Power bank 10000mAh", fr: "Batterie externe 10000mAh" } },
  "tm5": { name: { es: "Ratón inalámbrico", en: "Wireless mouse", fr: "Souris sans fil" } },

  // La Casa de la Moda
  "lcm1": { name: { es: "Vestido de lino", en: "Linen dress", fr: "Robe en lin" } },
  "lcm2": { name: { es: "Camisa africana bordada", en: "Embroidered African shirt", fr: "Chemise africaine brodée" } },
  "lcm3": { name: { es: "Pantalón de algodón", en: "Cotton pants", fr: "Pantalon en coton" } },
  "lcm4": { name: { es: "Falda estampada", en: "Printed skirt", fr: "Jupe imprimée" } },

  // Pizzería Continental
  "pc1": {
    name: { es: "Pizza Margarita", en: "Margherita pizza", fr: "Pizza Margherita" },
    description: { es: "Tomate, mozzarella y albahaca fresca", en: "Tomato, mozzarella, and fresh basil", fr: "Tomate, mozzarella et basilic frais" },
  },
  "pc2": {
    name: { es: "Pizza Pepperoni", en: "Pepperoni pizza", fr: "Pizza Pepperoni" },
    description: { es: "Con pepperoni picante importado", en: "With imported spicy pepperoni", fr: "Avec pepperoni épicé importé" },
  },
  "pc3": {
    name: { es: "Pizza Bata Especial", en: "Bata Special pizza", fr: "Pizza Spéciale Bata" },
    description: { es: "Con marisco local y mozzarella", en: "With local seafood and mozzarella", fr: "Avec fruits de mer locaux et mozzarella" },
  },
  "pc4": {
    name: { es: "Pizza Hawaiana", en: "Hawaiian pizza", fr: "Pizza Hawaïenne" },
    description: { es: "Jamón y piña", en: "Ham and pineapple", fr: "Jambon et ananas" },
  },
  "pc5": {
    name: { es: "Calzone de carne", en: "Meat calzone", fr: "Calzone à la viande" },
    description: { es: "Rellena de ternera y queso", en: "Stuffed with beef and cheese", fr: "Farci au bœuf et fromage" },
  },
  "pc6": {
    name: { es: "Focaccia con romero", en: "Focaccia with rosemary", fr: "Focaccia au romarin" },
    description: { es: "Recién horneada", en: "Freshly baked", fr: "Fraîchement cuite" },
  },
  "pc7": {
    name: { es: "Ensalada Caprese", en: "Caprese salad", fr: "Salade Caprese" },
    description: { es: "Tomate, mozzarella y albahaca", en: "Tomato, mozzarella, and basil", fr: "Tomate, mozzarella et basilic" },
  },
  "pc8": {
    name: { es: "Tiramisú casero", en: "Homemade tiramisu", fr: "Tiramisu maison" },
    description: { es: "Receta tradicional italiana", en: "Traditional Italian recipe", fr: "Recette traditionnelle italienne" },
  },

  // Restaurante Bata Beach
  "rbb1": {
    name: { es: "Pescado a la sal", en: "Salt-baked fish", fr: "Poisson au sel" },
    description: { es: "Entero con verduras al horno", en: "Whole with roasted vegetables", fr: "Entier avec légumes rôtis" },
  },
  "rbb2": {
    name: { es: "Gambas a la plancha", en: "Grilled shrimp", fr: "Crevettes grillées" },
    description: { es: "Con ajo y limón", en: "With garlic and lemon", fr: "Avec ail et citron" },
  },
  "rbb3": {
    name: { es: "Arroz con marisco", en: "Seafood rice", fr: "Riz aux fruits de mer" },
    description: { es: "Arroz caldoso con gambas y mejillones", en: "Soupy rice with shrimp and mussels", fr: "Riz liquide avec crevettes et moules" },
  },
  "rbb4": {
    name: { es: "Pulpo a la brasa", en: "Grilled octopus", fr: "Poulpe grillé" },
    description: { es: "Con patata y pimentón", en: "With potato and paprika", fr: "Avec pomme de terre et paprika" },
  },
  "rbb5": {
    name: { es: "Ceviche de pescado", en: "Fish ceviche", fr: "Ceviche de poisson" },
    description: { es: "Con lima y cilantro", en: "With lime and cilantro", fr: "Avec citron vert et coriandre" },
  },
  "rbb6": {
    name: { es: "Camarones al ajillo", en: "Garlic shrimp", fr: "Crevettes à l'ail" },
    description: { es: "Con guindilla y ajo", en: "With chili and garlic", fr: "Avec piment et ail" },
  },
  "rbb7": {
    name: { es: "Ensalada de la casa", en: "House salad", fr: "Salade maison" },
    description: { es: "Con aguacate y gambas", en: "With avocado and shrimp", fr: "Avec avocat et crevettes" },
  },
  "rbb8": {
    name: { es: "Flan de coco", en: "Coconut flan", fr: "Flan à la noix de coco" },
    description: { es: "Postre casero", en: "Homemade dessert", fr: "Dessert maison" },
  },

  // El Rincón del Sabor
  "rs1": {
    name: { es: "Pollo a la brasa", en: "Grilled chicken", fr: "Poulet grillé" },
    description: { es: "Con patatas y ensalada", en: "With potatoes and salad", fr: "Avec pommes de terre et salade" },
  },
  "rs2": {
    name: { es: "Pescado al ajillo", en: "Garlic fish", fr: "Poisson à l'ail" },
    description: { es: "Con salsa de ajo y limón", en: "With garlic and lemon sauce", fr: "Avec sauce à l'ail et citron" },
  },
  "rs3": {
    name: { es: "Brochetas de ternera", en: "Beef skewers", fr: "Brochettes de bœuf" },
    description: { es: "A la parrilla con cebolla", en: "Grilled with onion", fr: "Grillées avec oignon" },
  },
  "rs4": {
    name: { es: "Yuca con mojo", en: "Cassava with mojo", fr: "Manioc au mojo" },
    description: { es: "Guarnición tradicional", en: "Traditional side dish", fr: "Accompagnement traditionnel" },
  },
  "rs5": {
    name: { es: "Sopa de pescado", en: "Fish soup", fr: "Soupe de poisson" },
    description: { es: "Caldo casero con verduras", en: "Homemade broth with vegetables", fr: "Bouillon maison avec légumes" },
  },
  "rs6": {
    name: { es: "Arroz con pollo", en: "Chicken rice", fr: "Riz au poulet" },
    description: { es: "Arroz amarillo con pollo guisado", en: "Yellow rice with stewed chicken", fr: "Riz jaune avec poulet mijoté" },
  },

  // Asadero La Brasa
  "alb1": {
    name: { es: "Chuletón de ternera", en: "Beef chop", fr: "Côte de bœuf" },
    description: { es: "500g a la parrilla", en: "500g grilled", fr: "500g grillé" },
  },
  "alb2": {
    name: { es: "Costillas de cerdo BBQ", en: "BBQ pork ribs", fr: "Côtes de porc BBQ" },
    description: { es: "Con salsa barbacoa casera", en: "With homemade barbecue sauce", fr: "Avec sauce barbecue maison" },
  },
  "alb3": {
    name: { es: "Pollo entero asado", en: "Whole roast chicken", fr: "Poulet rôti entier" },
    description: { es: "Con papas y ensalada", en: "With potatoes and salad", fr: "Avec pommes de terre et salade" },
  },
  "alb4": {
    name: { es: "Brochetas mixtas", en: "Mixed skewers", fr: "Brochettes mixtes" },
    description: { es: "Pollo, ternera y verduras", en: "Chicken, beef, and vegetables", fr: "Poulet, bœuf et légumes" },
  },
  "alb5": {
    name: { es: "Chorizo a la parrilla", en: "Grilled chorizo", fr: "Chorizo grillé" },
    description: { es: "Con pan y chimichurri", en: "With bread and chimichurri", fr: "Avec pain et chimichurri" },
  },
  "alb6": {
    name: { es: "Ensalada mixta", en: "Mixed salad", fr: "Salade mixte" },
    description: { es: "Lechuga, tomate y cebolla", en: "Lettuce, tomato, and onion", fr: "Laitue, tomate et oignon" },
  },

  // Estilo Bata
  "eb1": { name: { es: "Corte y peinado", en: "Cut and style", fr: "Coupe et coiffure" } },
  "eb2": { name: { es: "Tratamiento de keratina", en: "Keratin treatment", fr: "Traitement à la kératine" } },
  "eb3": { name: { es: "Coloración completa", en: "Full color", fr: "Coloration complète" } },
  "eb4": { name: { es: "Peinado de novia", en: "Bridal hairstyle", fr: "Coiffure de mariée" } },

  // Fitness Bata
  "fb1": { name: { es: "Mensualidad completa", en: "Full monthly pass", fr: "Abonnement mensuel complet" } },
  "fb2": { name: { es: "Clase de spinning", en: "Spinning class", fr: "Cours de spinning" } },
  "fb3": { name: { es: "Entrenador personal", en: "Personal trainer", fr: "Coach personnel" } },

  // Hotel Bata Beach
  "hb1": { name: { es: "Habitación doble (noche)", en: "Double room (night)", fr: "Chambre double (nuit)" } },
  "hb2": { name: { es: "Suite con vistas (noche)", en: "Suite with views (night)", fr: "Suite avec vue (nuit)" } },
  "hb3": { name: { es: "Desayuno buffet", en: "Buffet breakfast", fr: "Petit-déjeuner buffet" } },

  // Ferretería Bata
  "fbt1": { name: { es: "Martillo profesional", en: "Professional hammer", fr: "Marteau professionnel" } },
  "fbt2": { name: { es: "Caja de tornillos (100u)", en: "Box of screws (100pcs)", fr: "Boîte de vis (100pcs)" } },
  "fbt3": { name: { es: "Destornillador eléctrico", en: "Electric screwdriver", fr: "Tournevis électrique" } },
  "fbt4": { name: { es: "Cinta métrica 5m", en: "Measuring tape 5m", fr: "Mètre ruban 5m" } },

  // Supermercado Central
  "sc1": { name: { es: "Agua mineral 5L", en: "Mineral water 5L", fr: "Eau minérale 5L" } },
  "sc2": { name: { es: "Arroz 5kg", en: "Rice 5kg", fr: "Riz 5kg" } },
  "sc3": { name: { es: "Aceite de girasol 1L", en: "Sunflower oil 1L", fr: "Huile de tournesol 1L" } },

  // Restaurante Mongomo
  "rm1": {
    name: { es: "Pollo a la brasa", en: "Grilled chicken", fr: "Poulet grillé" },
    description: { es: "Con papas y ensalada", en: "With potatoes and salad", fr: "Avec pommes de terre et salade" },
  },
  "rm2": {
    name: { es: "Costillas BBQ", en: "BBQ ribs", fr: "Côtes BBQ" },
    description: { es: "Con salsa barbacoa", en: "With barbecue sauce", fr: "Avec sauce barbecue" },
  },
  "rm3": {
    name: { es: "Brochetas mixtas", en: "Mixed skewers", fr: "Brochettes mixtes" },
    description: { es: "Con verduras a la parrilla", en: "With grilled vegetables", fr: "Avec légumes grillés" },
  },
  "rm4": {
    name: { es: "Pescado a la plancha", en: "Grilled fish", fr: "Poisson grillé" },
    description: { es: "Con limón y hierbas", en: "With lemon and herbs", fr: "Avec citron et herbes" },
  },
  "rm5": {
    name: { es: "Ensalada tropical", en: "Tropical salad", fr: "Salade tropicale" },
    description: { es: "Con mango y aguacate", en: "With mango and avocado", fr: "Avec mangue et avocat" },
  },
  "rm6": {
    name: { es: "Flan casero", en: "Homemade flan", fr: "Flan maison" },
    description: { es: "Postre tradicional", en: "Traditional dessert", fr: "Dessert traditionnel" },
  },

  // Moda Mongomo
  "mm1": { name: { es: "Camiseta algodón", en: "Cotton t-shirt", fr: "T-shirt en coton" } },
  "mm2": { name: { es: "Pantalón vaquero", en: "Jeans", fr: "Jean" } },
  "mm3": { name: { es: "Zapatillas deportivas", en: "Sneakers", fr: "Baskets" } },

  // Farmacia Mongomo
  "fmm1": { name: { es: "Paracetamol 500mg", en: "Paracetamol 500mg", fr: "Paracétamol 500mg" } },
  "fmm2": { name: { es: "Vitamina C", en: "Vitamin C", fr: "Vitamine C" } },
  "fmm3": { name: { es: "Alcohol 500ml", en: "Alcohol 500ml", fr: "Alcool 500ml" } },

  // Cafetería Ebebiyín
  "ce1": {
    name: { es: "Café con leche", en: "Latte", fr: "Café au lait" },
    description: { es: "Espresso con leche caliente", en: "Espresso with hot milk", fr: "Espresso avec lait chaud" },
  },
  "ce2": {
    name: { es: "Tostada con tomate", en: "Tomato toast", fr: "Tartine à la tomate" },
    description: { es: "Pan tostado con tomate fresco", en: "Toasted bread with fresh tomato", fr: "Pain grillé avec tomate fraîche" },
  },
  "ce3": {
    name: { es: "Zumo natural", en: "Fresh juice", fr: "Jus frais" },
    description: { es: "Naranja recién exprimida", en: "Freshly squeezed orange", fr: "Orange fraîchement pressée" },
  },
  "ce4": {
    name: { es: "Croissant", en: "Croissant", fr: "Croissant" },
    description: { es: "Recién horneado", en: "Freshly baked", fr: "Fraîchement cuit" },
  },
  "ce5": {
    name: { es: "Sandwich mixto", en: "Mixed sandwich", fr: "Sandwich mixte" },
    description: { es: "Jamón y queso", en: "Ham and cheese", fr: "Jambon et fromage" },
  },
  "ce6": {
    name: { es: "Tarta del día", en: "Cake of the day", fr: "Gâteau du jour" },
    description: { es: "Consulta la especialidad del día", en: "Ask about today's specialty", fr: "Renseignez-vous sur la spécialité du jour" },
  },

  // Restaurante Camerunés
  "rc1": {
    name: { es: "Ndolé con plátano", en: "Ndolé with plantain", fr: "Ndolé avec plantain" },
    description: { es: "Guiso tradicional de hojas de ndolé", en: "Traditional ndolé leaf stew", fr: "Ragoût traditionnel de feuilles de ndolé" },
  },
  "rc2": {
    name: { es: "Poulet DG", en: "Poulet DG", fr: "Poulet DG" },
    description: { es: "Pollo con plátano y verduras", en: "Chicken with plantain and vegetables", fr: "Poulet avec plantain et légumes" },
  },
  "rc3": {
    name: { es: "Eru con water fufu", en: "Eru with water fufu", fr: "Eru avec water fufu" },
    description: { es: "Plato tradicional de la región", en: "Traditional regional dish", fr: "Plat traditionnel de la région" },
  },
  "rc4": {
    name: { es: "Pescado a la braise", en: "Braised fish", fr: "Poisson braisé" },
    description: { es: "A la parrilla con especias", en: "Grilled with spices", fr: "Grillé avec épices" },
  },

  // Hotel Frontera
  "hf1": { name: { es: "Habitación individual", en: "Single room", fr: "Chambre simple" } },
  "hf2": { name: { es: "Habitación doble", en: "Double room", fr: "Chambre double" } },

  // Restaurante La Paz
  "rlp1": {
    name: { es: "Menú del día", en: "Menu of the day", fr: "Menu du jour" },
    description: { es: "Entrada + plato + postre", en: "Starter + main + dessert", fr: "Entrée + plat + dessert" },
  },
  "rlp2": {
    name: { es: "Salmón a la plancha", en: "Grilled salmon", fr: "Saumon grillé" },
    description: { es: "Con verduras salteadas", en: "With sautéed vegetables", fr: "Avec légumes sautés" },
  },
  "rlp3": {
    name: { es: "Risotto de setas", en: "Mushroom risotto", fr: "Risotto aux champignons" },
    description: { es: "Con parmesano y trufa", en: "With parmesan and truffle", fr: "Avec parmesan et truffe" },
  },
  "rlp4": {
    name: { es: "Ensalada César", en: "Caesar salad", fr: "Salade César" },
    description: { es: "Con pollo a la parrilla", en: "With grilled chicken", fr: "Avec poulet grillé" },
  },
  "rlp5": {
    name: { es: "Tarta de chocolate", en: "Chocolate cake", fr: "Gâteau au chocolat" },
    description: { es: "Con helado de vainilla", en: "With vanilla ice cream", fr: "Avec glace à la vanille" },
  },
  "rlp6": {
    name: { es: "Vino tinto (copa)", en: "Red wine (glass)", fr: "Vin rouge (verre)" },
    description: { es: "Rioja reserva", en: "Rioja reserva", fr: "Rioja reserva" },
  },

  // Clínica Ciudad Paz
  "cp1": { name: { es: "Consulta especialista", en: "Specialist consultation", fr: "Consultation spécialiste" } },
  "cp2": { name: { es: "Análisis clínicos", en: "Clinical tests", fr: "Analyses cliniques" } },
  "cp3": { name: { es: "Ecografía", en: "Ultrasound", fr: "Échographie" } },

  // Tech Ciudad Paz
  "tcp1": { name: { es: "Reparación pantalla", en: "Screen repair", fr: "Réparation d'écran" } },
  "tcp2": { name: { es: "Cargador USB-C", en: "USB-C charger", fr: "Chargeur USB-C" } },
  "tcp3": { name: { es: "Teclado inalámbrico", en: "Wireless keyboard", fr: "Clavier sans fil" } },

  // Supermercado Djibloho
  "sd1": { name: { es: "Cesta básica", en: "Basic basket", fr: "Panier de base" } },
  "sd2": { name: { es: "Leche en polvo", en: "Powdered milk", fr: "Lait en poudre" } },
  "sd3": { name: { es: "Pañales (paquete)", en: "Diapers (pack)", fr: "Couches (paquet)" } },
};