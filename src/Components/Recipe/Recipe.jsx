import React, { useEffect, useState } from "react";
import axios from "axios";
import time_icon from "../../assets/time.svg";
import viewers_icon from "../../assets/viewers.svg";
import Star from "../../assets/star.svg?react";

const Recipe = ({ searchQuery }) => {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = "d084b7e107574812a72d03d67f21034c";

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        let url = "";
        if (searchQuery) {
          // Search by query
          url = `https://api.spoonacular.com/recipes/complexSearch?query=${searchQuery}&number=6&addRecipeInformation=true&apiKey=${API_KEY}`;
        } else {
          // Random recipes
          url = `https://api.spoonacular.com/recipes/random?number=6&apiKey=${API_KEY}`;
        }

        const response = await axios.get(url);
        // Spoonacular random: response.data.recipes, complexSearch: response.data.results
        const data = response.data.recipes || response.data.results || [];

         if (data.length > 0) {
          setRecipes(data);
        } else {
          throw new Error("API returned no recipes");
        }
      } catch (error) {
        console.warn("API failed or limit reached, using local JSON:", error.message);
        
        // --- Fallback: fetch from public/recipes.json ---
        try {
          const localRes = await fetch("/recipes.json");
          const localData = await localRes.json();

          // Optionally: filter by search query locally
          const filteredData = searchQuery
          ? localData.filter((recipe) => {
              // split search query into words
              const queryWords = searchQuery.toLowerCase().split(",").map(q => q.trim());

              // check if any word matches title or ingredients
              return queryWords.every((word) => {
                const inTitle = recipe.title.toLowerCase().includes(word);
                const inIngredients = recipe.extendedIngredients?.some((ing) =>
                  ing.name.toLowerCase().includes(word)
                );
                return inTitle || inIngredients;
              });
            })
          : localData;


          setRecipes(filteredData.slice(0,6));
        } catch (jsonError) {
          console.error("Error loading local JSON:", jsonError);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [searchQuery, API_KEY]);

  return (
    <div className="recipe-box bg-[rgb(251,250,245)] py-5">
      {/* Header */}
      <div className="flex flex-col items-center justify-center mt-15 space-y-5">
        <h1 className="recipe-box text-center text-4xl font-bold">Recipe Suggestions</h1>
        <p className="recipe-box text-center px-10 text-md sm:text-lg text-gray-600">
          Delicious recipes curated just for you based on your search or random
          selection
        </p>
      </div>

      {/* Recipe cards */}
      {/* sm:gap-12 px-6 sm:px-20 md:px-30 lg:px-40 */}
      <div className="w-full py-15 grid grid-cols-1 md:grid-cols-2 md:px-5 lg:grid-cols-3 place-items-center lg:px-30 gap-5"> 
        {!loading && recipes.length > 0 ? (
          recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="recipe-cards-outer shadow-[0_4px_20px_#8fbc8f26] 
          overflow-hidden w-[85vw] sm:w-[85vw] md:w-[45vw] lg:w-[25vw] 
          h-auto min-h-[65vh] md:min-h-[70vh] lg:h-[75vh]
          flex flex-col items-center bg-[#fff] rounded-3xl 
          transform transition duration-500 hover:scale-103 hover:shadow-2xl hover:-translate-y-2 group">

              {/* Image */}
              <div className="relative w-full h-[30vh] sm:h-[28vh] md:h-[30vh] rounded-3xl overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <span className="absolute flex px-3 top-2 left-2 bg-white rounded-xl gap-1 items-center text-sm sm:text-base">
                  <Star className="w-4 text-yellow-500" />
                  {recipe.spoonacularScore
                    ? (recipe.spoonacularScore / 20).toFixed(1)
                    : "4.5"}
                </span>
              </div>

              {/* Info */}
              <div className="mt-8 mx-auto w-[80vw] sm:w-[72vw] md:w-[38vw] lg:w-[21vw] h-auto md:h-[38vh] space-y-4 px-3">
                <h1 className="recipe-cards text-center text-lg sm:text-xl md:text-2xl font-bold text-gray-800 truncate transition-colors duration-300 group-hover:text-[#8fbc8f]">
                  {recipe.title.length > 30
                    ? recipe.title.slice(0, 30) + "..."
                    : recipe.title}
                </h1>
                <p className="recipe-cards text-center text-sm sm:text-base md:text-xs text-gray-600 overflow-hidden text-ellipsis leading-snug">
                  {recipe.summary
                    ? recipe.summary.replace(/<[^>]+>/g, "").slice(0, 100) +
                      "..."
                    : "No description available."}
                </p>

                {/* Time & servings */}
                <div className="flex justify-center gap-5 sm:gap-7 flex-wrap">
                  <div className="flex gap-2 items-center">
                    <img src={time_icon} alt="time" />
                    <span className="recipe-cards text-sm sm:text-base text-gray-600">
                      {recipe.readyInMinutes
                        ? `${recipe.readyInMinutes} min`
                        : "N/A"}
                    </span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <img src={viewers_icon} alt="" />
                    <span className="recipe-cards text-sm sm:text-base text-gray-600">
                      {recipe.servings ? `${recipe.servings} servings` : "N/A"}
                    </span>
                  </div>
                </div>

                {/* Diet tags */}
                <div className="flex gap-2 flex-wrap justify-center">
                  {recipe.diets?.slice(0, 3).map((diet, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-[#f5f5dc] text-xs sm:text-sm text-gray-700 rounded-2xl border border-[#8fbc8f]"
                    >
                      {diet}
                    </span>
                  ))}
                </div>
              </div>

              {/* Button */}
              <button
                onClick={() => setSelectedRecipe(recipe)}
                className="btn-grn px-40 sm:px-15 lg:px-25 py-2 mt-5 mb-8 bg-[#8fbc8f] text-white text-sm sm:text-base rounded-2xl ml-1 hover:bg-[#7aa87a] transition"
              >
                View Recipe
              </button>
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
        <div className="fixed inset-0 bg-white bg-opacity-50 flex justify-center items-start z-50 overflow-auto pt-2">
          <div className="bg-[#f5f5e2] p-10 rounded-3xl max-w-7xl w-full relative">
            <button
              className="absolute top-7 right-14 text-[#e85629] text-3xl font-bold hover:text-[#f3805d]"
              onClick={() => setSelectedRecipe(null)}
            >
              X
            </button>
            <h1 className="text-3xl font-bold mb-2 text-[#8fbc8f]">
              {selectedRecipe.title}
            </h1>
            <div className="flex">
              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.title}
                className="shadow-lg w-150 h-100 object-cover my-4 rounded-2xl"
              />
              <div className="flex flex-col px-20">
                <h2 className="font-bold text-xl mt-5 mb-5">Ingredients:</h2>
                <ul className="list-disc ml-5 space-y-3 text-gray-800">
                  {selectedRecipe.extendedIngredients?.map((ing) => (
                    <li key={ing.id}>{ing.original}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <h2 className="font-bold text-xl mt-3 mb-3">Instructions:</h2>
              <p className="text-gray-700">
                {selectedRecipe.instructions
                  ? selectedRecipe.instructions.replace(/<[^>]+>/g, "")
                  : "No instructions available."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recipe;
