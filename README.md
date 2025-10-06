# Interactive Recipe Finder

An interactive web application that helps users find delicious recipes based on the ingredients they have or a search query. The app provides recipe suggestions, ingredient details, cooking instructions, and supports a local JSON fallback when the API limit is reached.

---

## 🌟 Problem Statement

Users often don't know what to cook with the ingredients they have. This app lets them enter ingredients or search for specific recipes and suggests options accordingly. It reduces food waste and cooking time with smart suggestions.

---

## ✅ Features

- Search recipes by ingredients or keywords.
- Display recipe cards with:
  - Recipe image
  - Title & short description
  - Cooking time & servings
  - Diet tags
  - Spoonacular score
- Modal to show:
  - Full ingredients list
  - Instructions
- Responsive design for mobile, tablet, and desktop.
- Dark/light mode toggle.
- Local JSON fallback if Spoonacular API limit is reached.

---

## 🛠️ Tools & Technologies

- **Frontend:** React.js, HTML, CSS, Tailwind CSS
- **API:** Spoonacular API (or local JSON fallback)
- **Routing:** React Router
- **Deployment:** Vercel

---

## 📂 Project Structure

/recipe-app
├─ /public
│ └─ recipes.json
├─ /src
│ ├─ /Components
│ │ ├─ Navbar/
│ │ ├─ Hero/
│ │ ├─ Recipe/
│ │ ├─ Smart/
│ │ ├─ Footer/
│ │ └─ SearchIngredients/
│ ├─ App.jsx
│ └─ index.js
├─ package.json
└─ README.md

---

## 💻 Running Locally

1. Clone the repository:

```bash
git clone https://github.com/your-username/recipe-app.git
cd recipe-finder

---

2. 🌐 Live Deployment
The app is deployed on Vercel: https://github.com/monishay20/interactive-recipe-finder

---

Future Scope:

Add user authentication and save favorite recipes.
Add nutrition facts for each recipe.
Add advanced filters for diet preferences (vegan, keto, etc.).
Implement multi-language support.

---

📚 References:

Spoonacular API Documentation
React Documentation
Tailwind CSS Documentation
Vercel Deployment

---