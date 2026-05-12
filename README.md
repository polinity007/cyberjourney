# Cooking Recipe App

A beautiful, responsive cooking recipe website built with vanilla HTML, CSS, and JavaScript.

## Features

✨ **Browse Recipes**
- View 6 sample recipes with detailed information
- Beautiful recipe cards with images, prep time, and servings

🔍 **Search & Filter**
- Search recipes by name or description
- Filter by cuisine type (Italian, Mexican, Asian, American, Indian)
- Filter by difficulty level (Easy, Medium, Hard)

❤️ **Save Favorites**
- Add/remove recipes from favorites
- Favorites are saved to browser's local storage
- View favorites with dedicated button

📱 **Responsive Design**
- Mobile-friendly layout
- Works on all device sizes
- Optimized for touch and desktop

🔍 **Recipe Details**
- Click any recipe to view full details
- See ingredients and step-by-step instructions
- View prep time, cook time, servings, and cuisine type

## Files

- `index.html` - HTML structure
- `style.css` - All styling and responsive design
- `script.js` - All JavaScript functionality and sample recipes
- `README.md` - This file

## How to Use

1. Open `index.html` in your web browser
2. Browse the recipe cards
3. Use search bar to find specific recipes
4. Use dropdown filters to narrow results by cuisine or difficulty
5. Click any recipe card to view full details and instructions
6. Click the heart icon to add recipes to favorites
7. Click "My Favorites" button to view only saved recipes

## Sample Recipes Included

1. **Spaghetti Carbonara** (Italian, Easy)
2. **Chicken Tikka Masala** (Indian, Medium)
3. **Tacos al Pastor** (Mexican, Medium)
4. **Caesar Salad** (American, Easy)
5. **Beef Stir Fry** (Asian, Easy)
6. **Margherita Pizza** (Italian, Hard)

## Customization

### Add More Recipes

Edit `script.js` and add new recipes to the `recipes` array:

```javascript
{
    id: 7,
    title: "Recipe Name",
    cuisine: "Cuisine Type",
    difficulty: "Easy|Medium|Hard",
    prepTime: "20 mins",
    cookTime: "30 mins",
    servings: 4,
    description: "Short description",
    image: "Image URL",
    ingredients: ["ingredient 1", "ingredient 2"],
    steps: ["Step 1", "Step 2"]
}
```

### Change Colors

Edit `style.css` and modify the gradient:
- Line 11: Main gradient background
- Line 25: Header gradient
- Line 65: Primary color (#667eea)

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with flexbox and grid
- **JavaScript (Vanilla)** - No frameworks or libraries
- **Local Storage** - Save favorites

## Features to Add (Future)

- Rating system
- User reviews
- Nutrition information
- Print recipe
- Share recipe on social media
- Categories (breakfast, lunch, dinner)
- Multiple languages
- Recipe video tutorials

## License

Free to use and modify for personal and commercial projects.

---

**Enjoy cooking! 🍳👨‍🍳**
