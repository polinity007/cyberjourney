// Function to get Unsplash image URL
function getUnsplashImage(query) {
    const accessKey = 'tXSxM1AvqzHYW5vKT4KJLKTKzvbM1aqaUAh8aGPr6wY';
    return `https://source.unsplash.com/300x200/?${encodeURIComponent(query)}&sig=${Math.random()}`;
}

// Sample recipes data
const recipes = [
    {
        id: 1,
        title: "Spaghetti Carbonara",
        cuisine: "Italian",
        difficulty: "Easy",
        prepTime: "20 mins",
        cookTime: "15 mins",
        servings: 4,
        description: "Classic Italian pasta with creamy sauce and bacon.",
        image: getUnsplashImage("spaghetti carbonara pasta"),
        ingredients: [
            "400g spaghetti",
            "200g pancetta or bacon, diced",
            "4 large eggs",
            "100g Pecorino Romano cheese, grated",
            "Black pepper",
            "Salt"
        ],
        steps: [
            "Bring a large pot of salted water to boil and cook spaghetti according to package directions.",
            "While pasta cooks, fry pancetta in a large skillet until crispy.",
            "In a bowl, whisk together eggs, cheese, and black pepper.",
            "Drain pasta (reserve 1 cup pasta water) and add to pancetta skillet.",
            "Remove from heat and quickly stir in egg mixture, adding pasta water as needed for creaminess.",
            "Serve immediately with extra cheese and pepper."
        ]
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        cuisine: "Indian",
        difficulty: "Medium",
        prepTime: "30 mins",
        cookTime: "45 mins",
        servings: 4,
        description: "Tender chicken in a rich, creamy tomato-based sauce.",
        image: getUnsplashImage("chicken tikka masala"),
        ingredients: [
            "800g chicken breast, cubed",
            "1 cup yogurt",
            "3 tbsp ginger-garlic paste",
            "2 tbsp tikka masala spice",
            "400ml coconut milk",
            "400g canned tomatoes",
            "2 onions, diced",
            "3 cloves garlic, minced",
            "Fresh cilantro"
        ],
        steps: [
            "Marinate chicken in yogurt, ginger-garlic paste, and half the spices for 30 minutes.",
            "Heat oil in a pan and fry chicken until golden. Set aside.",
            "In the same pan, sauté onions and garlic until soft.",
            "Add remaining spices and tomato paste. Cook for 2 minutes.",
            "Add canned tomatoes and coconut milk. Simmer for 10 minutes.",
            "Return chicken to pan and simmer until cooked through, about 15 minutes.",
            "Garnish with fresh cilantro and serve with rice or naan."
        ]
    },
    {
        id: 3,
        title: "Tacos al Pastor",
        cuisine: "Mexican",
        difficulty: "Medium",
        prepTime: "40 mins",
        cookTime: "30 mins",
        servings: 6,
        description: "Marinated pork tacos with pineapple and spices.",
        image: getUnsplashImage("tacos al pastor"),
        ingredients: [
            "1kg pork shoulder, sliced thin",
            "1 cup pineapple juice",
            "4 guajillo chiles",
            "2 chipotle peppers",
            "1 tbsp cumin",
            "1 tbsp oregano",
            "Corn tortillas",
            "Fresh onion",
            "Fresh cilantro",
            "Lime wedges"
        ],
        steps: [
            "Soak guajillo and chipotle chiles in hot water for 15 minutes.",
            "Blend soaked chiles with pineapple juice, cumin, oregano, and garlic.",
            "Marinate pork slices in the chile mixture for at least 30 minutes.",
            "Heat a grill or skillet to high heat.",
            "Grill marinated pork until charred and cooked through, about 8-10 minutes.",
            "Warm tortillas on the grill.",
            "Assemble tacos with pork, onion, cilantro, and serve with lime."
        ]
    },
    {
        id: 4,
        title: "Caesar Salad",
        cuisine: "American",
        difficulty: "Easy",
        prepTime: "15 mins",
        cookTime: "0 mins",
        servings: 2,
        description: "Crisp romaine lettuce with creamy Caesar dressing.",
        image: getUnsplashImage("caesar salad"),
        ingredients: [
            "2 heads romaine lettuce",
            "1/2 cup parmesan cheese, shaved",
            "1 cup croutons",
            "1/2 cup Caesar dressing",
            "Black pepper",
            "Lemon wedges"
        ],
        steps: [
            "Wash and dry romaine lettuce.",
            "Chop or tear lettuce into bite-sized pieces.",
            "Place lettuce in a large bowl.",
            "Add Caesar dressing and toss well.",
            "Top with parmesan, croutons, and black pepper.",
            "Serve immediately with lemon wedges."
        ]
    },
    {
        id: 5,
        title: "Beef Stir Fry",
        cuisine: "Asian",
        difficulty: "Easy",
        prepTime: "20 mins",
        cookTime: "15 mins",
        servings: 4,
        description: "Quick and easy beef stir fry with vegetables.",
        image: getUnsplashImage("beef stir fry"),
        ingredients: [
            "600g beef sirloin, sliced",
            "2 bell peppers, sliced",
            "1 broccoli head, florets",
            "2 carrots, julienned",
            "3 cloves garlic, minced",
            "3 tbsp soy sauce",
            "2 tbsp oyster sauce",
            "1 tbsp sesame oil",
            "Rice for serving"
        ],
        steps: [
            "Heat 2 tbsp oil in a wok or large skillet over high heat.",
            "Stir fry beef until browned. Remove and set aside.",
            "Add more oil and stir fry vegetables until tender-crisp, about 5 minutes.",
            "Return beef to the wok.",
            "Add soy sauce, oyster sauce, and sesame oil. Toss well.",
            "Serve over steamed rice."
        ]
    },
    {
        id: 6,
        title: "Margherita Pizza",
        cuisine: "Italian",
        difficulty: "Hard",
        prepTime: "2 hours",
        cookTime: "20 mins",
        servings: 2,
        description: "Classic pizza with fresh mozzarella, basil, and tomato.",
        image: getUnsplashImage("margherita pizza"),
        ingredients: [
            "500g pizza dough",
            "400g canned tomatoes",
            "250g fresh mozzarella",
            "Fresh basil",
            "Olive oil",
            "Salt and pepper"
        ],
        steps: [
            "Preheat oven to 250°C (480°F).",
            "Roll out pizza dough to desired thickness.",
            "Spread tomato sauce evenly over the base.",
            "Tear mozzarella and distribute over sauce.",
            "Drizzle with olive oil, salt, and pepper.",
            "Bake for 12-15 minutes until crust is golden.",
            "Top with fresh basil and serve immediately."
        ]
    },
    {
        id: 7,
        title: "Egusi Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "20 mins",
        cookTime: "40 mins",
        servings: 6,
        description: "Traditional Nigerian soup made with ground melon seeds, meat, and leafy vegetables.",
        image: getUnsplashImage("egusi soup Nigerian"),
        ingredients: [
            "2 cups egusi (melon seeds, ground)",
            "500g assorted meat (beef, goat, tripe)",
            "200g stockfish and/or dried fish",
            "2 cups palm oil",
            "2 cups chopped spinach or bitterleaf",
            "2 onions",
            "2 tbsp ground crayfish",
            "2-3 Scotch bonnet peppers",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Boil meat, stockfish, and tripe until tender; reserve stock.",
            "Blend onions and peppers into a smooth paste.",
            "Heat palm oil in a pot, add blended mixture, and fry for 5 min.",
            "Add ground egusi, stir continuously, cook for 10 min.",
            "Add meat, stockfish, crayfish, and seasoning; cook for 10 min.",
            "Add chopped spinach, simmer for 5 min, adjust salt."
        ]
    },
    {
        id: 8,
        title: "Ogbono Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "30 mins",
        servings: 6,
        description: "Rich and delicious Nigerian soup with ground ogbono seeds and assorted meats.",
        image: getUnsplashImage("ogbono soup Nigerian"),
        ingredients: [
            "1 cup ground ogbono seeds",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "1 cup palm oil",
            "2 cups chopped spinach or ugu",
            "2 tbsp ground crayfish",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Boil meat and stockfish; keep stock.",
            "Blend onions and peppers; add to palm oil and fry for 5 min.",
            "Sprinkle ogbono gradually, stir until smooth and slightly thick.",
            "Add meat, stockfish, crayfish, and stock; cook 10 min.",
            "Add spinach, cook for 5 more min, adjust seasoning."
        ]
    },
    {
        id: 9,
        title: "Okra Soup",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "25 mins",
        servings: 5,
        description: "Quick and simple Nigerian okra soup with tender meat and vegetables.",
        image: getUnsplashImage("okra soup Nigerian"),
        ingredients: [
            "500g chopped okra",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "1 cup palm oil",
            "1 tbsp ground crayfish",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Boil meat and stockfish until tender; keep stock.",
            "Blend onions and peppers; add to palm oil, fry for 5 min.",
            "Add ground crayfish and boiled meat; simmer 5 min.",
            "Stir in chopped okra; cook 5-10 min until slimy.",
            "Adjust seasoning, serve hot."
        ]
    },
    {
        id: 10,
        title: "Afang Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "20 mins",
        cookTime: "30 mins",
        servings: 6,
        description: "Delicious Nigerian soup with shredded afang leaves, waterleaf, and tender meats.",
        image: getUnsplashImage("afang soup Nigerian"),
        ingredients: [
            "2 cups afang (okazi) leaves, shredded",
            "2 cups waterleaf or spinach",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "1 cup palm oil",
            "2 tbsp ground crayfish",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "Salt and seasoning cubes to taste"
        ],
        steps: [
            "Boil meat and stockfish; reserve stock.",
            "Fry onions, peppers, and crayfish in palm oil.",
            "Add meat, stockfish, and some stock; simmer 10 min.",
            "Add waterleaf/spinach; cook 5 min.",
            "Add shredded afang leaves; simmer 10 min. Adjust seasoning."
        ]
    },
    {
        id: 11,
        title: "Vegetable Soup (Edikang Ikong)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "20 mins",
        cookTime: "35 mins",
        servings: 6,
        description: "Hearty Nigerian vegetable soup with pumpkin leaves, waterleaf, and assorted meats.",
        image: getUnsplashImage("edikang ikong soup"),
        ingredients: [
            "3 cups ugu (pumpkin) leaves",
            "2 cups waterleaf",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "1 cup palm oil",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "2 tbsp ground crayfish",
            "Salt and seasoning cubes to taste"
        ],
        steps: [
            "Boil meat and stockfish until tender.",
            "Fry onions and peppers in palm oil for 5 min.",
            "Add crayfish, meat, stockfish, and some stock.",
            "Stir in waterleaf; cook 5 min.",
            "Add pumpkin leaves; simmer 10 min. Adjust seasoning."
        ]
    },
    {
        id: 12,
        title: "Banga Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "30 mins",
        servings: 6,
        description: "Traditional Nigerian soup made with palm nut concentrate and aromatic spices.",
        image: getUnsplashImage("banga soup Nigerian"),
        ingredients: [
            "2 cups palm nut concentrate",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "2 tbsp ground crayfish",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "1 tbsp Banga spices",
            "Salt and seasoning cubes to taste"
        ],
        steps: [
            "Boil meat and stockfish; keep stock.",
            "Mix palm nut concentrate with water, strain, and pour into pot.",
            "Add Banga spices, crayfish, onions, and peppers.",
            "Add meat, stockfish, and seasoning; simmer 20 min.",
            "Serve hot."
        ]
    },
    {
        id: 13,
        title: "Oha Soup (Ora Soup)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "35 mins",
        servings: 6,
        description: "Delicious Nigerian soup with shredded oha leaves, waterleaf, and tender assorted meats.",
        image: getUnsplashImage("oha soup Nigerian"),
        ingredients: [
            "2 cups shredded oha leaves",
            "2 cups waterleaf or spinach",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "1 cup palm oil",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "2 tbsp ground crayfish",
            "A pinch of potash (optional)",
            "Salt and seasoning cubes to taste"
        ],
        steps: [
            "Boil meat and stockfish; reserve stock.",
            "Fry onions and peppers in palm oil for 5 min.",
            "Add meat, stockfish, and some stock; simmer 10 min.",
            "Add waterleaf; cook 5 min.",
            "Add shredded oha leaves; simmer 5-10 min. Adjust seasoning."
        ]
    },
    {
        id: 14,
        title: "Ofada Stew (Ayamase)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "25 mins",
        servings: 5,
        description: "Spicy Nigerian stew with green peppers, locust beans, and assorted meats.",
        image: getUnsplashImage("ofada stew Nigerian"),
        ingredients: [
            "1 cup green bell peppers",
            "4-5 green Scotch bonnet peppers",
            "2 medium onions",
            "1 cup palm oil",
            "500g assorted meat and offals",
            "2 tbsp locust beans (iru)",
            "Salt and seasoning cubes to taste"
        ],
        steps: [
            "Boil meat and offals until tender.",
            "Blend peppers and onions into a smooth paste.",
            "Heat palm oil until clear; add locust beans and fry briefly.",
            "Pour blended mixture into oil; fry for 10 min.",
            "Add boiled meat and seasoning; simmer for 10 min."
        ]
    },
    {
        id: 15,
        title: "Tomato Stew",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "25 mins",
        servings: 6,
        description: "Classic Nigerian tomato-based stew with tender meat.",
        image: getUnsplashImage("tomato stew"),
        ingredients: [
            "5 large tomatoes",
            "3 red bell peppers",
            "2 onions",
            "1 cup vegetable oil",
            "500g chicken or beef",
            "2 tbsp tomato paste",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Boil meat until tender; set aside.",
            "Blend tomatoes, bell peppers, and onions.",
            "Heat oil, fry blended mixture for 10 min.",
            "Add tomato paste, meat, seasoning; simmer 10 min."
        ]
    },
    {
        id: 16,
        title: "Egusi Okro Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "35 mins",
        servings: 6,
        description: "Rich Nigerian soup combining egusi and okra with assorted meats.",
        image: getUnsplashImage("egusi okro soup"),
        ingredients: [
            "1 cup ground egusi",
            "2 cups chopped okra",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "1 cup palm oil",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "2 tbsp ground crayfish",
            "Salt and seasoning cubes to taste"
        ],
        steps: [
            "Boil meat and stockfish; reserve stock.",
            "Fry onions and peppers in palm oil.",
            "Add ground egusi, stir, cook 10 min.",
            "Add meat, stockfish, okra, crayfish, and stock; simmer 10-15 min."
        ]
    },
    {
        id: 17,
        title: "White Soup (Ofe Nsala)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "10 mins",
        cookTime: "40 mins",
        servings: 6,
        description: "Mild and creamy Nigerian white soup made with catfish or goat meat.",
        image: getUnsplashImage("white soup Nigerian"),
        ingredients: [
            "500g catfish or goat meat",
            "200g yam (optional, thickener)",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "2 tbsp ground crayfish",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Boil meat and catfish; set aside stock.",
            "Blend onions and peppers; add to stock and simmer 10 min.",
            "Add yam paste (if using) as thickener.",
            "Add crayfish, seasoning, and meat; simmer 10 min."
        ]
    },
    {
        id: 18,
        title: "Pepper Soup (Chicken)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "25 mins",
        servings: 4,
        description: "Hot and spicy Nigerian chicken pepper soup with aromatic spices.",
        image: getUnsplashImage("pepper soup"),
        ingredients: [
            "500g chicken, cut into pieces",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "2 tbsp pepper soup spice mix",
            "Salt to taste",
            "1 tbsp ground crayfish (optional)"
        ],
        steps: [
            "Boil chicken with onions and seasoning cubes until tender.",
            "Blend or pound peppers and add to the pot.",
            "Add pepper soup spice; simmer 10 min.",
            "Adjust salt and serve hot."
        ]
    },
    {
        id: 19,
        title: "Goat Meat Pepper Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "10 mins",
        cookTime: "45 mins",
        servings: 6,
        description: "Aromatic and spicy Nigerian goat meat pepper soup.",
        image: getUnsplashImage("goat pepper soup"),
        ingredients: [
            "1 kg goat meat",
            "2 onions",
            "3-4 Scotch bonnet peppers",
            "2 tbsp pepper soup spice",
            "Salt and seasoning cubes to taste"
        ],
        steps: [
            "Boil goat meat until tender.",
            "Add blended onions and peppers.",
            "Add pepper soup spice and seasoning; simmer 10-15 min."
        ]
    },
    {
        id: 20,
        title: "Bitterleaf Soup (Ofe Onugbu)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "40 mins",
        servings: 6,
        description: "Traditional Nigerian bitterleaf soup with tender meat and seafood.",
        image: getUnsplashImage("bitterleaf soup"),
        ingredients: [
            "2 cups bitterleaf (washed thoroughly)",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "1 cup palm oil",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "2 tbsp ground crayfish",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Boil meat and stockfish; reserve stock.",
            "Fry onions, peppers, and crayfish in palm oil.",
            "Add meat, stockfish, and stock; simmer 10 min.",
            "Add bitterleaf; cook 10-15 min."
        ]
    },
    {
        id: 21,
        title: "Ukodo (Yam Pepper Soup)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "35 mins",
        servings: 5,
        description: "Hearty Nigerian yam pepper soup with tender goat meat.",
        image: getUnsplashImage("ukodo yam soup"),
        ingredients: [
            "500g yam, peeled and cubed",
            "500g goat meat",
            "2 onions",
            "3-4 Scotch bonnet peppers",
            "2 tbsp pepper soup spice",
            "Salt to taste"
        ],
        steps: [
            "Boil yam and goat meat until tender.",
            "Add blended onions and peppers.",
            "Add pepper soup spice; simmer 10 min."
        ]
    },
    {
        id: 22,
        title: "Groundnut (Peanut) Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "40 mins",
        servings: 6,
        description: "Creamy Nigerian groundnut soup with assorted meats.",
        image: getUnsplashImage("groundnut peanut soup"),
        ingredients: [
            "1 cup ground peanuts (blended)",
            "500g assorted meat",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "2 cups water or stock",
            "2 tbsp ground crayfish",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Boil meat until tender.",
            "Fry blended onions and peppers.",
            "Mix ground peanuts with stock to make paste; add to pot.",
            "Add meat, crayfish, seasoning; simmer 15-20 min."
        ]
    },
    {
        id: 23,
        title: "Isi Ewu (Goat Head Stew)",
        cuisine: "Nigerian",
        difficulty: "Hard",
        prepTime: "15 mins",
        cookTime: "45 mins",
        servings: 4,
        description: "Rich and flavorful Nigerian goat head stew with palm oil.",
        image: getUnsplashImage("isi ewu stew"),
        ingredients: [
            "1 goat head, cleaned and chopped",
            "1 cup palm oil",
            "2 onions",
            "3-4 Scotch bonnet peppers",
            "2 tbsp ground crayfish",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Boil goat head until tender.",
            "Fry blended onions, peppers, and crayfish in palm oil.",
            "Add meat, seasoning; simmer 10-15 min."
        ]
    },
    {
        id: 24,
        title: "Fisherman's Soup (Catfish Soup)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "10 mins",
        cookTime: "25 mins",
        servings: 5,
        description: "Fresh and aromatic Nigerian catfish soup with spices.",
        image: getUnsplashImage("catfish soup"),
        ingredients: [
            "1 kg catfish, cleaned and cut",
            "2 onions",
            "3-4 Scotch bonnet peppers",
            "2 tbsp crayfish",
            "2 seasoning cubes",
            "Salt to taste",
            "1 tbsp ground pepper soup spice"
        ],
        steps: [
            "Boil catfish with onions until cooked.",
            "Add blended peppers, crayfish, spice, and seasoning; simmer 10 min."
        ]
    },
    {
        id: 25,
        title: "Tomato & Pepper Vegetable Stew",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "25 mins",
        servings: 6,
        description: "Vibrant Nigerian vegetable stew with tomatoes and peppers.",
        image: getUnsplashImage("tomato pepper stew"),
        ingredients: [
            "5 large tomatoes",
            "3 red bell peppers",
            "2 onions",
            "1 cup vegetable oil",
            "500g meat or fish",
            "2 tbsp tomato paste",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Blend tomatoes, peppers, onions.",
            "Fry blended mixture in oil for 10 min.",
            "Add meat/fish, tomato paste, seasoning; simmer 10 min."
        ]
    },
    {
        id: 26,
        title: "Okpa Soup (Bambara Nut Soup)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "30 mins",
        servings: 6,
        description: "Unique Nigerian soup made with ground bambara nuts and assorted meats.",
        image: getUnsplashImage("okpa soup bambara"),
        ingredients: [
            "2 cups ground bambara nut (okpa flour)",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "2 cups water",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "Salt and seasoning cubes to taste"
        ],
        steps: [
            "Mix okpa flour with water to form smooth paste.",
            "Boil meat and stockfish; reserve stock.",
            "Fry blended onions and peppers in oil.",
            "Add meat, stockfish, and okpa paste; cook 15-20 min.",
            "Adjust seasoning; serve hot."
        ]
    },
    {
        id: 27,
        title: "Jollof Rice (Classic Nigerian Style)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "40 mins",
        servings: 6,
        description: "Classic Nigerian Jollof rice with vibrant tomato sauce and tender rice.",
        image: getUnsplashImage("jollof rice Nigerian"),
        ingredients: [
            "3 cups long-grain parboiled rice",
            "5 large tomatoes",
            "3 red bell peppers",
            "2 onions",
            "1/2 cup vegetable oil",
            "2 tbsp tomato paste",
            "2-3 seasoning cubes",
            "Salt to taste",
            "500g cooked chicken or beef (optional)"
        ],
        steps: [
            "Blend tomatoes, bell peppers, and onions into a smooth paste.",
            "Heat oil, fry tomato paste for 5 min, then add blended mixture.",
            "Cook sauce for 10-15 min until slightly thick.",
            "Wash rice and add to sauce; stir, add 4 cups water.",
            "Cover, simmer on low heat for 20-25 min until rice is cooked.",
            "Add cooked chicken or beef; stir gently."
        ]
    },
    {
        id: 28,
        title: "Fried Rice (Nigerian Style)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "15 mins",
        cookTime: "30 mins",
        servings: 6,
        description: "Quick and delicious Nigerian fried rice with vegetables and protein.",
        image: getUnsplashImage("fried rice Nigerian"),
        ingredients: [
            "3 cups long-grain parboiled rice",
            "1 cup mixed vegetables (carrots, peas, green beans)",
            "1/2 cup cooked shrimp or chicken (optional)",
            "1/2 cup vegetable oil",
            "2 onions",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Cook rice and set aside.",
            "Heat oil, fry chopped onions for 2 min.",
            "Add vegetables, stir-fry for 5 min.",
            "Add rice, cooked shrimp/chicken, seasoning, and salt; stir well.",
            "Fry for 5-7 min on medium heat, serve hot."
        ]
    },
    {
        id: 29,
        title: "Coconut Rice",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "30 mins",
        servings: 5,
        description: "Creamy Nigerian coconut rice with aromatic coconut milk.",
        image: getUnsplashImage("coconut rice"),
        ingredients: [
            "3 cups long-grain rice",
            "1 cup coconut milk",
            "2 cups water",
            "1/2 cup vegetable oil",
            "1 onion, chopped",
            "Salt to taste"
        ],
        steps: [
            "Wash rice and drain.",
            "Heat oil, fry onions for 2 min.",
            "Add rice, coconut milk, and water; stir and cook until rice is tender.",
            "Add salt to taste."
        ]
    },
    {
        id: 30,
        title: "White Rice & Stew",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "25 mins",
        servings: 5,
        description: "Simple white rice served with hot tomato stew.",
        image: getUnsplashImage("white rice stew"),
        ingredients: [
            "3 cups long-grain rice",
            "500g tomato stew (prepared)",
            "Salt to taste",
            "Water as needed"
        ],
        steps: [
            "Wash and cook rice with water and salt.",
            "Serve rice with hot tomato stew poured on top."
        ]
    },
    {
        id: 31,
        title: "Ofada Rice & Ayamase Stew",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "30 mins",
        servings: 6,
        description: "Traditional Ofada rice paired with authentic Ayamase stew.",
        image: getUnsplashImage("ofada rice Nigerian"),
        ingredients: [
            "3 cups Ofada rice",
            "1 cup Ayamase stew (Ofada stew)",
            "1/2 cup palm oil",
            "Salt to taste"
        ],
        steps: [
            "Wash and cook Ofada rice until tender.",
            "Serve with hot Ayamase stew poured over."
        ]
    },
    {
        id: 32,
        title: "Jollof Rice with Plantains",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "45 mins",
        servings: 6,
        description: "Flavorful Jollof rice served with crispy fried plantains.",
        image: getUnsplashImage("jollof rice plantains"),
        ingredients: [
            "3 cups long-grain rice",
            "5 large tomatoes",
            "2 red bell peppers",
            "2 onions",
            "1/2 cup vegetable oil",
            "2 tbsp tomato paste",
            "2-3 seasoning cubes",
            "3 ripe plantains",
            "Salt to taste"
        ],
        steps: [
            "Blend tomatoes, bell peppers, onions.",
            "Heat oil, fry tomato paste for 5 min; add blended mix and cook 15 min.",
            "Wash rice, add to sauce, cover, cook 20-25 min.",
            "Slice plantains, fry until golden; serve with rice."
        ]
    },
    {
        id: 33,
        title: "Vegetable Jollof Rice",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "40 mins",
        servings: 6,
        description: "Nutritious Jollof rice packed with colorful vegetables.",
        image: getUnsplashImage("vegetable jollof rice"),
        ingredients: [
            "3 cups rice",
            "4 large tomatoes",
            "2 red bell peppers",
            "1 cup mixed vegetables",
            "1/2 cup vegetable oil",
            "2 onions",
            "2 tbsp tomato paste",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Blend tomatoes, peppers, onions; fry in oil with tomato paste.",
            "Add rice and water; simmer 20-25 min.",
            "Add mixed vegetables; stir and cook 5 min."
        ]
    },
    {
        id: 34,
        title: "Spicy Jollof Rice (Extra Hot)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "45 mins",
        servings: 6,
        description: "Extra spicy Nigerian Jollof rice for heat lovers.",
        image: getUnsplashImage("spicy jollof rice"),
        ingredients: [
            "3 cups rice",
            "6 large tomatoes",
            "4 Scotch bonnet peppers",
            "2 onions",
            "1/2 cup vegetable oil",
            "2 tbsp tomato paste",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Blend tomatoes, peppers, onions; fry with oil and tomato paste.",
            "Add rice, water, seasoning; cook 25 min on low heat.",
            "Stir occasionally, serve hot."
        ]
    },
    {
        id: 35,
        title: "Jollof Rice with Shrimps",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "40 mins",
        servings: 5,
        description: "Elegant Jollof rice topped with succulent fried shrimps.",
        image: getUnsplashImage("jollof rice shrimp"),
        ingredients: [
            "3 cups rice",
            "500g shrimps",
            "4 tomatoes",
            "2 red bell peppers",
            "2 onions",
            "1/2 cup vegetable oil",
            "2 tbsp tomato paste",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Blend tomatoes, bell peppers, onions; fry in oil with tomato paste.",
            "Wash rice, add to sauce, simmer 20-25 min.",
            "Fry shrimps separately; add to rice before serving."
        ]
    },
    {
        id: 36,
        title: "Fried Rice with Liver",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "15 mins",
        cookTime: "35 mins",
        servings: 5,
        description: "Delicious fried rice with tender cooked liver.",
        image: getUnsplashImage("fried rice with liver"),
        ingredients: [
            "3 cups rice",
            "1/2 cup cooked liver, diced",
            "1 cup mixed vegetables",
            "1/2 cup vegetable oil",
            "2 onions",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Cook rice and set aside.",
            "Heat oil, fry onions and vegetables for 5 min.",
            "Add liver, rice, seasoning; fry 5-7 min, serve hot."
        ]
    },
    {
        id: 37,
        title: "Steamed Rice with Vegetable Sauce",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "25 mins",
        servings: 5,
        description: "Fluffy steamed rice with healthy vegetable sauce.",
        image: getUnsplashImage("steamed rice"),
        ingredients: [
            "3 cups long-grain rice",
            "1 cup vegetable sauce (spinach, ugu, or okra)",
            "1/2 cup vegetable oil",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Cook rice with water and salt.",
            "Pour vegetable sauce over rice and mix; serve hot."
        ]
    },
    {
        id: 38,
        title: "Jollof Rice with Chicken",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "45 mins",
        servings: 6,
        description: "Aromatic Jollof rice with tender cooked chicken.",
        image: getUnsplashImage("jollof rice chicken"),
        ingredients: [
            "3 cups rice",
            "500g cooked chicken",
            "5 tomatoes",
            "2 red bell peppers",
            "2 onions",
            "1/2 cup oil",
            "2 tbsp tomato paste",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Blend tomatoes, peppers, onions; fry with oil and tomato paste.",
            "Add rice and water; cook 20-25 min.",
            "Add chicken; stir gently."
        ]
    },
    {
        id: 39,
        title: "Fried Rice with Egg",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "15 mins",
        cookTime: "35 mins",
        servings: 5,
        description: "Classic fried rice with scrambled eggs and vegetables.",
        image: getUnsplashImage("fried rice with egg"),
        ingredients: [
            "3 cups rice",
            "3 boiled eggs, chopped",
            "1 cup mixed vegetables",
            "1/2 cup oil",
            "2 onions",
            "2 seasoning cubes",
            "Salt"
        ],
        steps: [
            "Cook rice and set aside.",
            "Fry onions and vegetables, add rice, eggs, and seasoning; fry 5-7 min."
        ]
    },
    {
        id: 40,
        title: "Coconut Jollof Rice",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "40 mins",
        servings: 5,
        description: "Rich Jollof rice infused with creamy coconut milk.",
        image: getUnsplashImage("coconut jollof rice"),
        ingredients: [
            "3 cups rice",
            "1 cup coconut milk",
            "5 tomatoes",
            "2 onions",
            "1/2 cup vegetable oil",
            "2 tbsp tomato paste",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Blend tomatoes and onions; fry with oil and tomato paste.",
            "Add rice, coconut milk, water, seasoning; simmer 25-30 min."
        ]
    },
    {
        id: 41,
        title: "Native Jollof Rice (Smoky)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "45 mins",
        servings: 6,
        description: "Authentic smoky Jollof rice with traditional smoked fish.",
        image: getUnsplashImage("native jollof rice"),
        ingredients: [
            "3 cups rice",
            "5 tomatoes",
            "2 onions",
            "1/2 cup vegetable oil",
            "2 tbsp tomato paste",
            "2-3 smoked fish",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Blend tomatoes and onions; fry with oil and tomato paste.",
            "Add rice, water, smoked fish, seasoning; cook 25-30 min."
        ]
    },
    {
        id: 42,
        title: "Rice & Beans Combo (Jollof Beans Rice)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "50 mins",
        servings: 6,
        description: "Hearty rice and beans combined with flavorful Jollof sauce.",
        image: getUnsplashImage("rice beans jollof"),
        ingredients: [
            "2 cups rice",
            "2 cups cooked beans (brown or black-eyed)",
            "4 tomatoes",
            "2 red bell peppers",
            "2 onions",
            "1/2 cup oil",
            "2 tbsp tomato paste",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Blend tomatoes, peppers, onions; fry with oil and tomato paste.",
            "Add rice, water, beans, seasoning; simmer 25-30 min."
        ]
    },
    {
        id: 43,
        title: "Jollof Rice with Fish",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "45 mins",
        servings: 5,
        description: "Flavorful Jollof rice served with grilled or fried fish.",
        image: getUnsplashImage("jollof rice fish"),
        ingredients: [
            "3 cups rice",
            "500g fried or grilled fish",
            "5 tomatoes",
            "2 red bell peppers",
            "2 onions",
            "1/2 cup oil",
            "2 tbsp tomato paste",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Blend tomatoes, peppers, onions; fry with oil and tomato paste.",
            "Add rice and water; cook 20-25 min.",
            "Serve with fried fish."
        ]
    },
    {
        id: 44,
        title: "Spicy Coconut Rice",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "40 mins",
        servings: 5,
        description: "Creamy and spicy coconut rice with Scotch bonnet peppers.",
        image: getUnsplashImage("spicy coconut rice"),
        ingredients: [
            "3 cups rice",
            "1 cup coconut milk",
            "3 Scotch bonnet peppers",
            "4 tomatoes",
            "2 onions",
            "1/2 cup oil",
            "2 tbsp tomato paste",
            "Salt"
        ],
        steps: [
            "Blend tomatoes, peppers, onions; fry with oil and tomato paste.",
            "Add rice, coconut milk, water, seasoning; simmer 25-30 min."
        ]
    },
    {
        id: 45,
        title: "Fried Rice with Chicken & Vegetable Medley",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "15 mins",
        cookTime: "35 mins",
        servings: 6,
        description: "Colorful fried rice with tender chicken and mixed vegetables.",
        image: getUnsplashImage("fried rice chicken vegetables"),
        ingredients: [
            "3 cups rice",
            "1/2 cup cooked chicken",
            "1 cup mixed vegetables",
            "1/2 cup oil",
            "2 onions",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Cook rice and set aside.",
            "Fry onions, vegetables, chicken; add rice and seasoning; stir-fry 5-7 min."
        ]
    },
    {
        id: 46,
        title: "Jollof Rice with Yam Chips",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "45 mins",
        servings: 6,
        description: "Traditional Jollof rice with optional crispy yam chips on the side.",
        image: getUnsplashImage("jollof rice yam"),
        ingredients: [
            "3 cups rice",
            "5 tomatoes",
            "2 red bell peppers",
            "2 onions",
            "1/2 cup oil",
            "2 tbsp tomato paste",
            "Salt and seasoning cubes",
            "2 medium yams, sliced (optional)"
        ],
        steps: [
            "Blend tomatoes, peppers, onions; fry with oil and tomato paste.",
            "Add rice and water; cook 25-30 min.",
            "Slice yams, fry until golden; serve alongside rice."
        ]
    },
    {
        id: 47,
        title: "Pounded Yam",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "5 mins",
        cookTime: "15 mins",
        servings: 4,
        description: "Smooth and stretchy pounded yam, a classic Nigerian swallow.",
        image: getUnsplashImage("pounded yam Nigerian"),
        ingredients: [
            "2 cups yam flour (or boiled yam)",
            "Water"
        ],
        steps: [
            "Boil water in a pot.",
            "Gradually stir yam flour into boiling water.",
            "Pound with a wooden mortar or stir continuously until smooth and stretchy."
        ]
    },
    {
        id: 48,
        title: "Amala (Yam Flour)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "5 mins",
        cookTime: "10 mins",
        servings: 4,
        description: "Quick and delicious yam flour swallow, a staple in Nigerian cuisine.",
        image: getUnsplashImage("amala Nigerian fufu"),
        ingredients: [
            "2 cups yam flour (elubo)",
            "3 cups water"
        ],
        steps: [
            "Boil water in a pot.",
            "Pour yam flour into boiling water gradually, stirring constantly.",
            "Stir until smooth and stretchy."
        ]
    },
    {
        id: 49,
        title: "Eba (Garri)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "2 mins",
        cookTime: "5 mins",
        servings: 4,
        description: "Quick and easy garri swallow made with hot water.",
        image: getUnsplashImage("eba garri Nigerian"),
        ingredients: [
            "2 cups garri",
            "2 cups hot water"
        ],
        steps: [
            "Boil water.",
            "Pour hot water over garri gradually, stir until smooth.",
            "Knead slightly and serve."
        ]
    },
    {
        id: 50,
        title: "Semovita (Semolina Fufu)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "3 mins",
        cookTime: "5 mins",
        servings: 4,
        description: "Smooth semolina fufu, a popular Nigerian swallow.",
        image: getUnsplashImage("semovita fufu"),
        ingredients: [
            "2 cups semovita",
            "3 cups water"
        ],
        steps: [
            "Boil water in a pot.",
            "Stir semovita into boiling water gradually.",
            "Stir until smooth and stretchy."
        ]
    },
    {
        id: 51,
        title: "Cassava Fufu",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "15 mins",
        servings: 4,
        description: "Smooth and nutritious cassava flour fufu.",
        image: getUnsplashImage("cassava fufu"),
        ingredients: [
            "2 cups cassava flour",
            "3 cups water"
        ],
        steps: [
            "Boil water.",
            "Gradually stir cassava flour into water.",
            "Cook and stir until smooth and stretchy."
        ]
    },
    {
        id: 52,
        title: "Plantain Fufu",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "5 mins",
        cookTime: "15 mins",
        servings: 4,
        description: "Soft and creamy plantain fufu made from boiled plantains.",
        image: getUnsplashImage("plantain fufu"),
        ingredients: [
            "3 ripe plantains",
            "Water"
        ],
        steps: [
            "Peel and boil plantains until soft.",
            "Mash until smooth, adding water gradually.",
            "Serve with preferred soup."
        ]
    },
    {
        id: 53,
        title: "Ogi / Pap (Corn Porridge)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "5 mins",
        cookTime: "10 mins",
        servings: 4,
        description: "Creamy corn porridge, popular Nigerian breakfast.",
        image: getUnsplashImage("ogi pap corn porridge"),
        ingredients: [
            "1 cup fermented corn",
            "4 cups water",
            "Sugar (optional)"
        ],
        steps: [
            "Mix corn with water and strain.",
            "Boil liquid until smooth and slightly thick.",
            "Serve warm with sugar or milk."
        ]
    },
    {
        id: 54,
        title: "Fufu (Plantain & Cassava Mix)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "15 mins",
        servings: 4,
        description: "Delicious blend of plantain and cassava flour fufu.",
        image: getUnsplashImage("plantain cassava fufu"),
        ingredients: [
            "1 cup cassava flour",
            "1 cup ripe plantain flour",
            "3 cups water"
        ],
        steps: [
            "Boil water and gradually stir in flours.",
            "Stir until smooth, stretchy, and uniform.",
            "Serve with vegetable or meat soups."
        ]
    },
    {
        id: 55,
        title: "Tapioca Swallow",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "5 mins",
        cookTime: "5 mins",
        servings: 4,
        description: "Quick and smooth tapioca swallow.",
        image: getUnsplashImage("tapioca swallow"),
        ingredients: [
            "2 cups tapioca flour",
            "3 cups boiling water"
        ],
        steps: [
            "Pour boiling water into tapioca flour gradually.",
            "Stir until smooth and stretchy.",
            "Serve with preferred soup."
        ]
    },
    {
        id: 56,
        title: "Ukodo Fufu (Yam & Pepper Mix)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "15 mins",
        servings: 4,
        description: "Peppery yam flour fufu with a spicy kick.",
        image: getUnsplashImage("ukodo fufu yam"),
        ingredients: [
            "2 cups yam flour",
            "1 tsp ground pepper",
            "3 cups water"
        ],
        steps: [
            "Boil water, add pepper.",
            "Gradually stir in yam flour, stir until smooth.",
            "Serve with yam pepper soup or vegetable soup."
        ]
    },
    {
        id: 57,
        title: "Amala with Gbegiri Soup",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "5 mins",
        cookTime: "20 mins",
        servings: 4,
        description: "Smooth yam flour amala served with creamy bean soup.",
        image: getUnsplashImage("amala gbegiri soup"),
        ingredients: [
            "2 cups yam flour (elubo)",
            "3 cups water",
            "2 cups cooked beans",
            "1/2 cup palm oil",
            "2 onions",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Boil water, pour yam flour gradually, stir until smooth.",
            "In separate pot, blend cooked beans, fry with palm oil, onions, and seasoning.",
            "Serve amala with gbegiri soup."
        ]
    },
    {
        id: 58,
        title: "Eba with Okra Soup",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "7 mins",
        cookTime: "25 mins",
        servings: 4,
        description: "Quick garri eba paired with traditional slimy okra soup.",
        image: getUnsplashImage("eba okra soup"),
        ingredients: [
            "2 cups garri",
            "2 cups hot water",
            "500g chopped okra",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "1 cup palm oil",
            "1 tbsp ground crayfish",
            "2 onions",
            "2 Scotch bonnet peppers",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Boil meat and stockfish until tender.",
            "Blend onions and peppers; fry in palm oil for 5 min.",
            "Add meat, stockfish, okra, crayfish; cook 5-10 min.",
            "Prepare eba: pour hot water over garri, stir smooth.",
            "Serve eba with okra soup."
        ]
    },
    {
        id: 59,
        title: "Pounded Yam with Afang Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "40 mins",
        servings: 4,
        description: "Creamy pounded yam served with traditional Afang soup.",
        image: getUnsplashImage("pounded yam afang soup"),
        ingredients: [
            "2 cups yam flour",
            "Water",
            "2 cups afang (okazi) leaves, shredded",
            "2 cups waterleaf or spinach",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "1 cup palm oil",
            "2 tbsp ground crayfish",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Prepare pounded yam: boil water, gradually stir in yam flour until smooth.",
            "Boil meat and stockfish; reserve stock.",
            "Fry onions, peppers, crayfish in palm oil.",
            "Add meat, stockfish, waterleaf; cook 5 min.",
            "Add afang leaves; simmer 10 min.",
            "Serve pounded yam with afang soup."
        ]
    },
    {
        id: 60,
        title: "Cassava Fufu with Ogbono Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "40 mins",
        servings: 4,
        description: "Smooth cassava fufu paired with rich ogbono soup.",
        image: getUnsplashImage("cassava fufu ogbono soup"),
        ingredients: [
            "2 cups cassava flour",
            "3 cups water",
            "1 cup ground ogbono seeds",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "1 cup palm oil",
            "2 cups chopped spinach",
            "2 tbsp ground crayfish",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Prepare cassava fufu: boil water, gradually stir in cassava flour until smooth.",
            "Boil meat and stockfish; keep stock.",
            "Blend onions and peppers; fry in palm oil.",
            "Sprinkle ogbono gradually, stir until thick.",
            "Add meat, stockfish, crayfish, stock; cook 10 min.",
            "Add spinach; simmer 5 min.",
            "Serve cassava fufu with ogbono soup."
        ]
    },
    {
        id: 61,
        title: "Plantain Fufu with Banga Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "40 mins",
        servings: 4,
        description: "Soft plantain fufu served with aromatic banga soup.",
        image: getUnsplashImage("plantain fufu banga soup"),
        ingredients: [
            "3 ripe plantains",
            "Water",
            "2 cups palm nut concentrate",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "2 tbsp ground crayfish",
            "2 onions",
            "2-3 Scotch bonnet peppers",
            "1 tbsp Banga spices",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Prepare plantain fufu: peel, boil plantains until soft, mash with water.",
            "Boil meat and stockfish; keep stock.",
            "Mix palm nut concentrate with water, strain.",
            "Add Banga spices, crayfish, onions, peppers.",
            "Add meat, stockfish, seasoning; simmer 20 min.",
            "Serve plantain fufu with banga soup."
        ]
    },
    {
        id: 62,
        title: "Semovita with Egusi Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "20 mins",
        cookTime: "45 mins",
        servings: 4,
        description: "Smooth semovita fufu paired with classic egusi soup.",
        image: getUnsplashImage("semovita egusi soup"),
        ingredients: [
            "2 cups semovita",
            "3 cups water",
            "2 cups ground egusi",
            "500g assorted meat",
            "200g stockfish/dried fish",
            "2 cups palm oil",
            "2 cups chopped spinach",
            "2 onions",
            "2 tbsp ground crayfish",
            "2-3 Scotch bonnet peppers",
            "2 seasoning cubes",
            "Salt to taste"
        ],
        steps: [
            "Prepare semovita: boil water, stir semovita gradually until smooth.",
            "Boil meat and stockfish; reserve stock.",
            "Blend onions and peppers; fry in palm oil.",
            "Add ground egusi, stir continuously, cook 10 min.",
            "Add meat, stockfish, crayfish, seasoning; cook 10 min.",
            "Add spinach; simmer 5 min.",
            "Serve semovita with egusi soup."
        ]
    },
    {
        id: 63,
        title: "Ogi Pap with Akara",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "20 mins",
        servings: 4,
        description: "Creamy corn pap served with fried bean fritters.",
        image: getUnsplashImage("pap akara"),
        ingredients: [
            "1 cup fermented corn",
            "4 cups water",
            "1 cup ground beans",
            "2 onions",
            "2 Scotch bonnet peppers",
            "Oil for frying",
            "Salt to taste"
        ],
        steps: [
            "Prepare pap: mix corn with water, strain, boil until thick.",
            "Blend beans, onions, peppers into paste.",
            "Heat oil, scoop bean mixture, fry until golden.",
            "Serve warm pap with fried akara."
        ]
    },
    {
        id: 64,
        title: "Cassava & Cocoyam Fufu Mix",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "15 mins",
        servings: 4,
        description: "Unique blend of cassava and cocoyam flour fufu.",
        image: getUnsplashImage("cassava cocoyam fufu"),
        ingredients: [
            "1 cup cassava flour",
            "1 cup cocoyam flour",
            "3 cups water"
        ],
        steps: [
            "Boil water and gradually stir in both flours.",
            "Stir until smooth, stretchy, and uniform.",
            "Serve with vegetable or meat soups."
        ]
    },
    {
        id: 65,
        title: "Plantain & Cocoyam Fufu",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "15 mins",
        servings: 4,
        description: "Delicious combination of plantain and cocoyam fufu.",
        image: getUnsplashImage("plantain cocoyam fufu"),
        ingredients: [
            "1 cup plantain flour",
            "1 cup cocoyam flour",
            "3 cups water"
        ],
        steps: [
            "Boil water and gradually stir in both flours.",
            "Stir until smooth and stretchy.",
            "Serve with preferred soup."
        ]
    },
    {
        id: 66,
        title: "Ukodo with Goat Meat Pepper Soup",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "50 mins",
        servings: 4,
        description: "Peppery yam fufu served with aromatic goat meat pepper soup.",
        image: getUnsplashImage("ukodo yam pepper soup"),
        ingredients: [
            "2 cups yam flour",
            "1 tsp ground pepper",
            "3 cups water",
            "1 kg goat meat",
            "2 onions",
            "3-4 Scotch bonnet peppers",
            "2 tbsp pepper soup spice",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Prepare ukodo fufu: boil water, add pepper, gradually stir in yam flour until smooth.",
            "Boil goat meat until tender.",
            "Add blended onions and peppers.",
            "Add pepper soup spice and seasoning; simmer 10-15 min.",
            "Serve ukodo fufu with goat meat pepper soup."
        ]
    },
    {
        id: 67,
        title: "Puff-Puff",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "15 mins",
        servings: 6,
        description: "Soft and fluffy fried dough balls, a beloved Nigerian snack.",
        image: getUnsplashImage("puff puff Nigerian snack"),
        ingredients: [
            "2 cups flour",
            "1/2 cup sugar",
            "1 tsp yeast",
            "1/2 tsp salt",
            "Water",
            "Oil for deep frying"
        ],
        steps: [
            "Mix flour, sugar, yeast, salt, and water into smooth batter.",
            "Leave to rise 30–45 min.",
            "Deep fry spoonfuls of batter until golden brown."
        ]
    },
    {
        id: 68,
        title: "Akara (Bean Cake)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "15 mins",
        cookTime: "15 mins",
        servings: 6,
        description: "Golden fried bean fritters with a crispy exterior and soft interior.",
        image: getUnsplashImage("akara bean cake"),
        ingredients: [
            "2 cups peeled black-eyed beans",
            "1 onion",
            "1-2 Scotch bonnet peppers",
            "Salt",
            "Oil for deep frying"
        ],
        steps: [
            "Blend beans, onion, and pepper into smooth paste.",
            "Add salt; mix well.",
            "Deep fry spoonfuls until golden."
        ]
    },
    {
        id: 69,
        title: "Chin Chin",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "15 mins",
        servings: 6,
        description: "Crispy fried pastry snack with a hint of nutmeg.",
        image: getUnsplashImage("chin chin pastry"),
        ingredients: [
            "3 cups flour",
            "1/2 cup sugar",
            "1/2 tsp nutmeg",
            "1/2 cup milk",
            "Oil for frying"
        ],
        steps: [
            "Mix all dry ingredients, add milk to form dough.",
            "Roll and cut into small shapes.",
            "Deep fry until golden brown."
        ]
    },
    {
        id: 70,
        title: "Meat Pie",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "20 mins",
        cookTime: "25 mins",
        servings: 6,
        description: "Savory pastry filled with seasoned minced meat.",
        image: getUnsplashImage("meat pie pastry"),
        ingredients: [
            "2 cups flour",
            "100g margarine",
            "1/2 cup water",
            "250g minced meat",
            "1 onion, chopped",
            "Salt and seasoning cubes"
        ],
        steps: [
            "Mix flour and margarine into pastry.",
            "Cook meat with onion and seasoning; cool.",
            "Fill pastry with meat, fold, seal edges.",
            "Bake at 180°C for 25 min."
        ]
    },
    {
        id: 71,
        title: "Suya (Spicy Grilled Meat)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "15 mins",
        cookTime: "20 mins",
        servings: 4,
        description: "Delicious spicy grilled meat strips with authentic suya spices.",
        image: getUnsplashImage("suya grilled meat"),
        ingredients: [
            "500g beef or chicken",
            "2 tbsp suya spice mix",
            "Salt",
            "Skewers"
        ],
        steps: [
            "Cut meat into strips; season with suya spice and salt.",
            "Skewer and grill over medium heat until cooked."
        ]
    },
    {
        id: 72,
        title: "Boli (Roasted Plantain)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "5 mins",
        cookTime: "15 mins",
        servings: 4,
        description: "Simple roasted plantain with charred skin, perfect street food snack.",
        image: getUnsplashImage("boli roasted plantain"),
        ingredients: [
            "4 ripe plantains",
            "Salt (optional)"
        ],
        steps: [
            "Roast plantains on open fire or oven until skins blacken.",
            "Peel and serve with ground pepper sauce."
        ]
    },
    {
        id: 73,
        title: "Gala Roll (Hot Dog)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "5 mins",
        cookTime: "10 mins",
        servings: 4,
        description: "Quick Nigerian-style hot dog with grilled sausage.",
        image: getUnsplashImage("gala roll hot dog"),
        ingredients: [
            "4 Gala sausages",
            "4 bread rolls",
            "Ketchup or mayo"
        ],
        steps: [
            "Grill sausages; place in bread rolls.",
            "Add ketchup/mayo; serve hot."
        ]
    },
    {
        id: 74,
        title: "Egg Roll",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "20 mins",
        servings: 6,
        description: "Savory fried pastry rolls filled with minced meat and onions.",
        image: getUnsplashImage("egg roll pastry"),
        ingredients: [
            "2 cups flour",
            "1 cup cooked minced meat",
            "1 onion, chopped",
            "1 egg",
            "Oil for frying"
        ],
        steps: [
            "Mix flour with water to form dough.",
            "Roll, fill with meat and onion.",
            "Seal, brush with egg, bake or fry until golden."
        ]
    },
    {
        id: 75,
        title: "Nkwobi (Cow Foot Dish)",
        cuisine: "Nigerian",
        difficulty: "Medium",
        prepTime: "15 mins",
        cookTime: "45 mins",
        servings: 4,
        description: "Tender cow foot mixed with palm oil and crayfish, a traditional Nigerian delicacy.",
        image: getUnsplashImage("nkwobi cow foot"),
        ingredients: [
            "500g cow foot",
            "1/4 cup palm oil",
            "2 tbsp potash",
            "2 tbsp ground crayfish",
            "1 onion",
            "Seasoning cubes"
        ],
        steps: [
            "Boil cow foot until tender.",
            "Mix palm oil and potash; add crayfish and seasoning.",
            "Mix with cooked cow foot; serve in a bowl."
        ]
    },
    {
        id: 76,
        title: "Kilishi (Dried Spicy Meat)",
        cuisine: "Nigerian",
        difficulty: "Easy",
        prepTime: "10 mins",
        cookTime: "15 mins",
        servings: 4,
        description: "Delicious dried and spiced beef strips, perfect as a snack.",
        image: getUnsplashImage("kilishi dried meat"),
        ingredients: [
            "500g beef",
            "2 tbsp Kilishi spice mix",
            "Salt"
        ],
        steps: [
            "Slice beef thinly; season with Kilishi spice.",
            "Sun-dry or grill until dry; serve as snack."
        ]
    }
];

// DOM Elements
const recipesGrid = document.getElementById('recipesGrid');
const searchInput = document.getElementById('searchInput');
const cuisineFilter = document.getElementById('cuisineFilter');
const difficultyFilter = document.getElementById('difficultyFilter');
const favoritesBtn = document.getElementById('favoritesBtn');
const recipeModal = document.getElementById('recipeModal');
const closeModal = document.querySelector('.close');
const modalBody = document.getElementById('modalBody');

// State
let filteredRecipes = recipes;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let showingFavorites = false;

// Returns an image URL for a recipe. Uses recipe.image if set and not a placeholder.
// Otherwise falls back to Unsplash Source (no API key required).
function getImageUrl(recipe) {
    if (!recipe) return 'https://source.unsplash.com/600x400/?food';
    const img = recipe.image || '';
    // detect the placeholder pattern used in this project
    if (img && !img.includes('via.placeholder.com')) return img;
    // Use recipe title as a query; include 'food' to bias results
    const query = encodeURIComponent((recipe.title || recipe.cuisine || 'food') + ' food');
    return `https://source.unsplash.com/600x400/?${query}`;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    displayRecipes(recipes);
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    searchInput.addEventListener('input', filterRecipes);
    cuisineFilter.addEventListener('change', filterRecipes);
    difficultyFilter.addEventListener('change', filterRecipes);
    favoritesBtn.addEventListener('click', toggleFavorites);
    closeModal.addEventListener('click', () => closeRecipeModal());
    window.addEventListener('click', (e) => {
        if (e.target === recipeModal) closeRecipeModal();
    });
}

// Filter Recipes
function filterRecipes() {
    const searchTerm = searchInput.value.toLowerCase();
    const cuisine = cuisineFilter.value;
    const difficulty = difficultyFilter.value;
    const sourceRecipes = showingFavorites ? favorites : recipes;

    filteredRecipes = sourceRecipes.filter(recipe => {
        const matchesSearch = recipe.title.toLowerCase().includes(searchTerm) ||
                            recipe.description.toLowerCase().includes(searchTerm);
        const matchesCuisine = !cuisine || recipe.cuisine === cuisine;
        const matchesDifficulty = !difficulty || recipe.difficulty === difficulty;

        return matchesSearch && matchesCuisine && matchesDifficulty;
    });

    displayRecipes(filteredRecipes);
}

// Display Recipes
function displayRecipes(recipesToShow) {
    recipesGrid.innerHTML = '';

    if (recipesToShow.length === 0) {
        recipesGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <h2>No recipes found</h2>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }

    recipesToShow.forEach(recipe => {
        const isFavorited = favorites.some(fav => fav.id === recipe.id);
        const card = document.createElement('div');
        card.className = 'recipe-card';
        const imgSrc = getImageUrl(recipe);
        card.innerHTML = `
            <img src="${imgSrc}" alt="${recipe.title}" class="recipe-image">
            <div class="recipe-info">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.prepTime}</span>
                    <span>🍽️ ${recipe.servings} servings</span>
                </div>
                <div class="recipe-tags">
                    <span class="tag">${recipe.cuisine}</span>
                </div>
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-footer">
                    <span class="recipe-difficulty difficulty-${recipe.difficulty.toLowerCase()}">
                        ${recipe.difficulty}
                    </span>
                    <button class="favorite-btn" data-id="${recipe.id}">
                        ${isFavorited ? '❤️' : '🤍'}
                    </button>
                </div>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('favorite-btn')) {
                openRecipeModal(recipe);
            }
        });

        const favoriteBtn = card.querySelector('.favorite-btn');
        favoriteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(recipe, favoriteBtn);
        });

        recipesGrid.appendChild(card);
    });
}

// Toggle Favorite
function toggleFavorite(recipe, button) {
    const index = favorites.findIndex(fav => fav.id === recipe.id);

    if (index === -1) {
        favorites.push(recipe);
        button.textContent = '❤️';
    } else {
        favorites.splice(index, 1);
        button.textContent = '🤍';
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
    if (showingFavorites) filterRecipes();
}

// Toggle Favorites View
function toggleFavorites() {
    showingFavorites = !showingFavorites;
    favoritesBtn.style.background = showingFavorites ? '#667eea' : '#ff6b6b';
    favoritesBtn.style.color = 'white';
    filterRecipes();
}

// Open Recipe Modal
function openRecipeModal(recipe) {
    const modalImg = getImageUrl(recipe);
    modalBody.innerHTML = `
        <img src="${modalImg}" alt="${recipe.title}" class="modal-image" style="width:100%;max-height:300px;object-fit:cover;margin-bottom:12px;">
        <h2>${recipe.title}</h2>
        <div class="modal-meta">
            <div>⏱️ Prep: ${recipe.prepTime}</div>
            <div>🔥 Cook: ${recipe.cookTime}</div>
            <div>🍽️ Serves: ${recipe.servings}</div>
            <div>📍 Cuisine: ${recipe.cuisine}</div>
        </div>
        
        <h3>Ingredients</h3>
        <ul class="ingredients-list">
            ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
        </ul>

        <h3>Instructions</h3>
        <ol class="steps-list">
            ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
        </ol>
    `;
    recipeModal.classList.add('show');
}

// Close Recipe Modal
function closeRecipeModal() {
    recipeModal.classList.remove('show');
}
