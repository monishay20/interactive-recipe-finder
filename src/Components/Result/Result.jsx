import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const Result = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const API_KEY = "d084b7e107574812a72d03d67f21034c"; // your API key
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const ingredients = queryParams.get("ingredients"); // e.g., "tomato,onion"

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&number=12&apiKey=${API_KEY}`
        );
        const data = await response.json();

        if (data.length > 0) {
          setRecipes(data);
        } else {
          throw new Error("API returned no recipes");
        }
      } catch (error) {
        console.warn("API failed or limit reached, using local JSON:", error.message);

        // Fallback to local JSON
        try {
          const localRes = await fetch("/recipes.json");
          const localData = await localRes.json();

          const ingredientArray = ingredients
            .toLowerCase()
            .split(",")
            .map((i) => i.trim())
            .filter((i) => i.length > 0);

          // More flexible match — partial inclusion allowed
          const filteredData = localData.filter((recipe) => {
            const recipeIngredients = recipe.extendedIngredients
              ? recipe.extendedIngredients.map((i) => i.name.toLowerCase())
              : [];
            return ingredientArray.every((word) =>
              recipeIngredients.some((ri) => ri.includes(word))
            );
          });

          // ✅ If no matches, show random fallback
          const finalData =
            filteredData.length > 0
              ? filteredData
              : localData.sort(() => 0.5 - Math.random()).slice(0, 12);

            setRecipes(finalData.slice(0, 12));
          } catch (jsonError) {
            console.error("Error loading local JSON:", jsonError);
          }

      } finally {
        setLoading(false);
      }
    };

    if (ingredients) fetchRecipes();
  }, [ingredients]);

  if (loading) {
    return <p className="text-center mt-20 text-gray-600">Loading recipes...</p>;
  }

  return (
    <div className="recipe-box w-full mt-20 py-10 px-10 bg-[#fdfcf8] min-h-screen">
      <h1 className="recipe-box text-3xl font-bold text-gray-800 mb-8">
        Recipes Based on Your Ingredients
      </h1>

        {/* cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {!loading && recipes.length > 0 ? (
          recipes.map(recipe => (
            <div
              key={recipe.id}
              className="recipe-cards-outer bg-white rounded-2xl shadow-md overflow-hidden transform transition duration-300 hover:scale-105"
            >
              {/* Image */}
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col justify-between h-[220px]">
                <h2 className="recipe-cards text-lg font-semibold text-gray-800 truncate">
                  {recipe.title.length > 40
                    ? recipe.title.slice(0, 40) + "..."
                    : recipe.title}
                </h2>

                <p className="recipe-cards text-sm text-gray-600 mt-2 overflow-hidden">
                  {recipe.usedIngredients
                  ? `Uses: ${recipe.usedIngredients.map(i => i.name).join(", ")}`
                  : recipe.extendedIngredients
                  ? `Uses: ${recipe.extendedIngredients.map(i => i.name).join(", ")}`
                  : "Ingredients info unavailable"}
                </p>

                <div className="recipe-cards flex justify-between items-center mt-4 text-sm text-gray-600">
                  <span>
                    {recipe.missedIngredients?.length
                      ? `${recipe.missedIngredients.length} missing`
                      : "All ingredients available"}
                  </span>
                </div>

                <button
                  onClick={async () => {
                    try {
                      // Try fetching from Spoonacular API
                      const res = await fetch(
                        `https://api.spoonacular.com/recipes/${recipe.id}/information?apiKey=${API_KEY}`
                      );
                      const data = await res.json();
                      setSelectedRecipe(data);
                    } catch (err) {
                      console.warn("API failed, using local JSON:", err);

                      // Fallback to local JSON
                      try {
                        const localRes = await fetch("/recipes.json");
                        const localData = await localRes.json();
                        const foundRecipe = localData.find((r) => r.id === recipe.id);
                        if (foundRecipe) setSelectedRecipe(foundRecipe);
                        else console.error("Recipe not found in local JSON");
                      } catch (jsonErr) {
                        console.error("Failed loading local JSON:", jsonErr);
                      }
                    }
                  }}
                  className="mt-4 w-full bg-[#ff8c69] text-white py-2 rounded-xl text-sm hover:bg-[#e87b58] transition"
                >
                  View Recipe
                </button>

              </div>
            </div>
          ))
        )  : !loading ? (
          <p className="col-span-3 text-center text-gray-500">
            No recipes found. Try another search.
          </p>
        ) : null}
      </div>

      {/* Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-[70vw] max-h-[80vh] overflow-auto p-6 relative">
            <button
              className="absolute top-4 right-4 text-gray-600 text-xl"
              onClick={() => setSelectedRecipe(null)}
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold mb-4">{selectedRecipe.title}</h2>
            <img
              src={selectedRecipe.image}
              alt={selectedRecipe.title}
              className="w-full h-64 object-cover rounded-xl mb-4"
            />

            <h3 className="font-semibold text-lg mt-4 mb-2">Ingredients:</h3>
            <ul className="list-disc ml-5 space-y-2 text-gray-800">
                  {selectedRecipe.extendedIngredients?.length
                    ? selectedRecipe.extendedIngredients.map((ing) => (
                        <li key={ing.id}>{ing.name}</li>
                      ))
                    : <li>No ingredients available.</li>}
                </ul>

            <h3 className="font-semibold text-lg mt-4 mb-2">Instructions:</h3>
            <p className="text-gray-700">
                {selectedRecipe.instructions
                  ? selectedRecipe.instructions.replace(/<[^>]+>/g, "")
                  : "No instructions available."}
              </p>

            <div className="flex gap-4 mt-4 text-gray-600 text-sm">
              <span>Time: {selectedRecipe.readyInMinutes || "N/A"} min</span>
              <span>Servings: {selectedRecipe.servings || "N/A"}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Result;

