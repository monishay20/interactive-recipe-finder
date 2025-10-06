import React, { useState } from 'react'
import search_icon from '../../assets/search.svg'

const Hero = ({ onSearch }) => { // receive onSearch as a prop
 
  const [query, setQuery] = useState("");

  const handleClick = () => {
    if(query.trim()) {
      onSearch(query); // send query to parent
    }
  };

  return (
    <div className='relative w-full h-[600px] sm:h-[650px] bg-cover bg-center flex align items-center justify-center' style={{backgroundImage: "url('https://media.istockphoto.com/id/603906484/photo/vegetable-salad.jpg?s=1024x1024&w=is&k=20&c=t5NQDSRIomaRRcU1A1xdBuDM7AMtRQwIbFDAARk7Rr4=')"}}>

        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Box */}
       <div className="hero relative z-10 p-5 sm:p-15 mt-15 bg-[#fff] rounded-3xl w-[90%] md:w-3xl h-auto sm:h-[440px] flex flex-col space-y-5">

            <h1 className="hero text-4xl sm:text-5xl md:text-6xl font-bold text-gray-800 mx-auto">Find Recipes with</h1>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#8fbc8f] mx-auto">What You Have</h1>
            
            <p className='hero mt-2 mx-auto text-gray-600 text-sm sm:text-base md:text-md text-center'>Transform your leftover ingredients into delicious meals. Reduce food waste while discovering amazing recipes tailored to what's in your kitchen.</p>

            {/* Search Bar */}
            <div className='flex flex-col sm:flex-row items-center justify-center gap-3 mt-3'>

                <div className='flex w-[80vw] sm:w-[25vw] h-10 rounded-2xl bg-[#fff] border border-[#8fbc8f]'>
                    <img className='px-2' src={search_icon} alt="search" />
                    <input type="text" placeholder='Search...' value={query} onChange={(e) => setQuery(e.target.value)} className='flex-1 outline-none px-2' />
                </div>
                <button onClick={handleClick} className='w-[18vw] sm:w-[12vw] h-12 border-none bg-[#FF8C69] rounded-xl text-white text-sm md:text-lg hover:bg-[#f87e59] mt-3 sm:mt-0'>Cook Now</button>
            </div>
        </div>
    </div>
  )
}
export default Hero;

