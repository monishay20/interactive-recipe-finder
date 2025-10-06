import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo.svg'

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <div className="navbar fixed top-0 w-full z-50 bg-[#fdfcf8] p-4 flex items-center justify-around border border-[#2d34361a]">

      <div className='flex items-center justify-around gap-2 font-semibold text-3xl'>
        <div className= 'logo'>
          <img src={logo} alt="" />
        </div>
        <span className='text-[#8fbc8f]'>FlavorFind</span>
      </div>
      <div className='hidden sm:flex items-center justify-center gap-4 sm:gap-10 text-gray-700'>
        <span className='navbar hover:text-[#8fbc8f] hover:cursor-pointer'>Home</span>
        <span className='navbar hover:text-[#8fbc8f] hover:cursor-pointer'>About</span>
        <span className='navbar hover:text-[#8fbc8f] hover:cursor-pointer'>Contact</span>
      </div>
      <button onClick={() => setDarkMode(prev => !prev)} 
        className='py-2 px-6 bg-[#FF8C69] text-[#FFFFFF] rounded-lg border-none hover:bg-[#f87e59]' >
          {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  )
}
export default Navbar
