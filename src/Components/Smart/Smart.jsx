import React from 'react'
import quick from '../../assets/quick.svg'
import healthy from '../../assets/healthy.svg'
import popular from '../../assets/popular.svg'
import Leaf from "../../assets/leaf.svg?react"
import Arrow from '../../assets/zig-zag-arrow.svg?react'

const Smart = () => {
  return (
    <div className='w-full overflow-x-hidden smart bg-[#f5f5dc]'>

        <div className='flex flex-col align items-center justify-center py-15 space-y-4'>
            <h1 className='smart text-gray-800 text-center text-3xl font-bold'>Smart Recipe Categories</h1>
            <p className='smart text-center text-gray-600 px-10'>Discover recipes tailored to your preferences and cooking style</p>
        </div>

        <div className='mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 place-items-center justify-center gap-30 px-6 sm:px-24 lg:px-15'>

            {/* Box 1 */}
            <div className='smartbox-1-shadow flex flex-col align items-center justify-center w-full sm:w-[90vw] md:w-[28vw] lg:w-[23vw] h-[62vh] bg-[color-mix(in_oklab,_#ff8c69_10%,_transparent)] rounded-4xl space-y-10 transform transition duration-300  hover:-translate-y-5 group'>
                <div className='bg-[#ff8c69] p-4 rounded-2xl transition-transform duration-300 ease-in-out group-hover:scale-110'>
                    <img src={quick} alt="" />
                </div>
                <h1 className='smart-heading text-gray-800 font-semibold text-xl group-hover:text-[#8fbc8f]'>Quick Recipes</h1>
                <p className='smart-text text-center text-gray-600 font font-sans-serif'>Ready in under 30 minutes</p>
                <div className='flex gap-2'>
                    <span className='text-2xl font-bold text-[#8fbc8f]'>127</span>
                    <span className='smart-text text-gray-600 mt-1.5'>recipes</span>
                </div>
                <button className='bg-[#fff] px-30 sm:px-50 md:px-7 lg:px-25 py-2 text-sm text-gray-600 rounded-3xl group-hover:border border-[#8fbc8f] group-hover:text-[#8fbc8f]'>Explore recipes</button>
            </div>


            {/* Box 2 */}
            <div className='smartbox-2-shadow flex flex-col align items-center justify-center w-full sm:w-[90vw] md:w-[28vw] lg:w-[23vw] h-[62vh] bg-[color-mix(in_oklab,_#8fbc8f_10%,_transparent)] rounded-4xl space-y-10 transform transition duration-300  hover:-translate-y-5 group' >
                <div className='bg-[#8fbc8f] p-4 rounded-2xl transition-transform duration-300 ease-in-out group-hover:scale-110'>
                    <img src={healthy} alt="" />
                </div>
                <h1 className='smart2-heading text-gray-800 font-semibold text-xl group-hover:text-[#8fbc8f]'>Healthy Choices</h1>
                <p className='smart-text text-center text-gray-600 font font-sans-serif'>Nutritious and balanced meals</p>
                <div className='flex gap-2'>
                    <span className='text-2xl font-bold text-[#8fbc8f]'>89</span>
                    <span className='smart-text text-gray-600 mt-1.5'>recipes</span>
                </div>
                <button className='bg-[#fff] px-50 md:px-7 lg:px-25 py-2 text-sm text-gray-600 rounded-3xl group-hover:border border-[#8fbc8f] group-hover:text-[#8fbc8f]'>Explore recipes</button>
            </div>


            {/* Box 3 */}
            <div className='smartbox-3-shadow flex flex-col align items-center justify-center w-full sm:w-[90vw] md:w-[28vw] lg:w-[23vw] h-[62vh] bg-[color-mix(in_oklab,_#deb887_10%,_transparent)] rounded-4xl space-y-10 transform transition duration-300  hover:-translate-y-5 group'>
                <div className='bg-[#deb887] p-4 rounded-2xl transition-transform duration-300 ease-in-out group-hover:scale-110'>
                    <img src={popular} alt="" />
                </div>
                <h1 className='smart3-heading text-gray-800 font-semibold text-xl group-hover:text-[#8fbc8f]'>Most Popular</h1>
                <p className='smart-text text-center text-gray-600 font font-sans-serif'>Community favorites</p>
                <div className='flex gap-2'>
                    <span className='text-2xl font-bold text-[#8fbc8f]'>156</span>
                    <span className='smart-text text-gray-600 mt-1.5'>recipes</span>
                </div>
                <button className='bg-[#fff] px-50 md:px-7 lg:px-25 py-2 text-sm text-gray-600 rounded-3xl group-hover:border border-[#8fbc8f] group-hover:text-[#8fbc8f]'>Explore recipes</button>
            </div>
            
        </div>


        {/* Extra boxes */}
        {/* <div class="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">*/}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8  max-w-4xl mx-auto mt-16 pb-15 place-items-center min:px-5'>

            <div className='navbar flex align items-center justify-center bg-white w-[432px] h-[124px] p-6 shadow-[0_4px_20px_#8fbc8f26] gap-5 rounded-3xl' >
                <div className="bg-[color-mix(in_oklab,_#8fbc8f_10%,_transparent)] p-3 rounded-xl">
                    <Leaf className="text-[#8fbc8f]" /> {/* explicitly set color */}
                </div>

                <div className='space-y-2'>
                    <h1 className='navbar font-semibold text-lg text-gray-800'>Dietary Preferences</h1>
                    <p className='navbar text-gray-600 text-xs'>Filter by vegetarian, vegan, gluten-free, and more dietary needs</p>
                </div>
            </div>


            <div className='navbar flex align items-center justify-center bg-white w-[432px] h-[124px] p-6 shadow-[0_4px_20px_#8fbc8f26] gap-5 rounded-3xl' >
                <div className=" bg-[color-mix(in_oklab,_#ff8c69_10%,_transparent)] p-3 rounded-xl">
                    <Arrow className="text-[#ff8c69]" /> {/* explicitly set color */}
                </div>

                <div className='space-y-2'>
                    <h1 className='navbar font-semibold text-lg text-gray-800'>Smart Recommendations</h1>
                    <p className='navbar text-gray-600 text-xs'>AI-powered suggestions based on your cooking history and preferences</p>
                </div>
            </div>

        </div>

    </div>
  )
}

export default Smart