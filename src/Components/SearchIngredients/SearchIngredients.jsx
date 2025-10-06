import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const SearchIngredients = () => {

  const navigate = useNavigate();
  const [ingredients, setIngredients] = useState([]);


  // popular ingredients
  const popularIngredients = ["Onions", "Tomatoes", "Garlic", "Pasta", "Rice", "Egg", "Cheese"];

  // Add ingredient (avoid duplicates)
  const addIngredient = (item) => {
    if(!ingredients.includes(item)) {
      setIngredients([...ingredients, item]);
    }
  }

  // Remove ingredient
  const removeIngredient = (item) => {
    setIngredients(ingredients.filter(ing => ing !== item));
  };

  // Handle Cook Now click
  const handleCookNow = () => {
    if (ingredients.length > 0) {
      const ingredientString = ingredients .map(i => i.toLowerCase().trim())
      .join(",");
      navigate(`/result?ingredients=${ingredientString}`);
    }
  }

  return (
    <div className='searchIngredients w-full overflow-x-hidden flex flex-col items-center justify-center text-center bg-[color-mix(in_oklab,_#f5f5dc_50%,_transparent)] py-14 mt-2'>
      <div className='space-y-5'>
        <h1 className='searchIngredients text-3xl sm:text-4xl text-gray-800 font-bold'>What's in Your Kitchen?</h1>
        <p className='searchIngredients text-gray-600 text-center text-sm sm:text-lg'>Add your ingredients and let us find the perfect recipes for you</p>
      </div>

      {/* white box */}
      <div className='searchIngredients-box space-y-7 w-[90vw] sm:w-[90vw] md:w-[70vw] lg:w-[50vw] h-[auto] sm:h-[70vh] bg-[#fff] py-10 px-6 sm:px-10 mt-15 rounded-3xl shadow-[0_4px_20px_#8fbc8f26] p-8'>

        {/* Search box */}
        <div className=' flex align items-center justify-center gap-3'>
          <div className='searchIngredients-searchbox  sm:w-[40vw] h-10 bg-[#faebd7] flex align items-center rounded-3xl border border-[#8fbc8f] py-4 px-6'>
            <input type="text" placeholder='Type an ingredient an press Enter...' className='searchIngredients-searchbox flex-1 outline-none px-2 text-sm'
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target.value.trim() !== "") {
                  addIngredient(e.target.value.trim());
                  e.target.value = "";
                }
              }}
            />
          </div>  
          <div className='px-3 py-1 bg-[#8fbc8f] rounded-2xl text-2xl text-white cursor-pointer'
               onClick={() => {}}>+</div>
        </div>

        {/* Your Ingredients */}  
        <h1 className='searchIngredients-box font-semibold text-xl text-gray-800'>Your Ingredients ({ingredients.length})</h1>

        <div className='flex gap-2 flex-wrap'>
          {ingredients.map((item, idx) => (

            <span key={idx} className='px-3 py-2 bg-[color-mix(in_oklab,_#8fbc8f_10%,_transparent)] text-xs text-[#8fbc8f] rounded-2xl border border-[color-mix(in_oklab,_#8fbc8f_20%,_transparent)]'>{item} 
              <span className="text-[#8fbc8f] cursor-pointer" onClick={() => removeIngredient(item)}>✕</span>
            </span>

          ))}
        </div>

        {/* Cook now button */}
           <div className='flex align items-center justify-center mb-15'>
          <button 
            className={`btn-org lg:w-[18vw] md:w-[35vw] sm:w-[35vw] h-12 mt-8 rounded-2xl text-white shadow-[0_8px_32px_#ff8c691f] 
              ${ingredients.length === 0 ? "bg-[#ffa07a] opacity-60 cursor-not-allowed" : "bg-[#ff8c69] cursor-pointer"}`}
            disabled={ingredients.length === 0}
            onClick={handleCookNow}
          >
            Cook Now with {ingredients.length} Ingredients
          </button>
        </div>
          <hr className='text-gray-300' />
          
          <div className='space-y-5'>
            <p className='searchIngredients-box text-sm text-gray-600'>Popular ingredients:</p>
            <div className='flex gap-2 flex-wrap'>
              {popularIngredients.map((item, idx) => (
              <span key={idx}
                    onClick={() => addIngredient(item)}
                    className='cursor-pointer px-3 py-1 bg-[color-mix(in_oklab,_#deb887_20%,_transparent)] text-sm text-[#deb887] rounded-2xl border border-[color-mix(in_oklab,_#deb887_30%,_transparent)]'>
                + {item}
              </span>
            ))}
            </div>
          </div>

      </div>

    </div>
  )
}

export default SearchIngredients
