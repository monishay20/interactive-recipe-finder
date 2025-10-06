import React from 'react'
import './Footer.css'
import logo from '../../assets/logo.svg'
import Facebook from '../../assets/facebook.svg?react'
import Twitter from '../../assets/twitter.svg?react'
import Instagram from '../../assets/instagram.svg?react'
import Mail from '../../assets/mail.svg?react'

const Footer = () => {
  return (
    <div className='footer py-15 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8'>
      
      <div className='space-y-6 lg:col-span-2'>
        <div className='flex items-center gap-2 font-semibold text-3xl'>
            <div className= 'logo'>
              <img src={logo} alt="" />
            </div>
            <span className='text-[#8fbc8f]'>FlavorFind</span>
          </div>

          <p className='footer text-sm text-gray-600'>Transform your kitchen ingredients into delicious meals while reducing food waste. Join millions of home cooks creating sustainable, flavorful dishes every day.</p>

          <div className='flex gap-5'>
            <a href="https://www.facebook.com/">
              <div className="group p-3 bg-white rounded-xl shadow-sm-custom transition-all duration-300 hover:bg-[#8fbc8f] hover:scale-105">
                <Facebook className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
              </div>
            </a>
            <a href="https://x.com/">
            <div className='group p-3 bg-white rounded-xl shadow-sm-custom transition-all duration-300 hover:bg-[#8fbc8f] hover:scale-105'>
              <Twitter className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
            </div>
            </a>
            <a href="https://www.instagram.com/">
              <div className='group p-3 bg-white rounded-xl shadow-sm-custom transition-all duration-300 hover:bg-[#8fbc8f] hover:scale-105'>
                <Instagram className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />
              </div>
            </a>
            <a href="">
              <div className='group p-3 bg-white rounded-xl shadow-sm-custom transition-all duration-300 hover:bg-[#8fbc8f] hover:scale-105'>
                <Mail className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" />  
              </div>
            </a>
          </div>
      </div>

      <div className='space-y-3'>
        <h1 className='font-semibold'>Product</h1>
        <ul className='footer text-gray-600 space-y-3'>
          <li>Recipes</li>
          <li>Meal Planning</li>
          <li>Shopping Lists</li>
          <li>Nutrition info</li>
        </ul>
      </div>

      <div className='space-y-3'>
        <h1 className='font-semibold'>Company</h1>
        <ul className='footer text-gray-600 space-y-3'>
          <li>About Us</li>
          <li>Our Mission</li>
          <li>Careers</li>
          <li>Press</li>
        </ul>
      </div>

      <div className='space-y-3'>
        <h1 className='font-semibold'>Support</h1>
        <ul className='footer text-gray-600 space-y-3'>
          <li>Help Center</li>
          <li>Contact Us</li>
          <li>Privacy Policy</li>
          <li>Terms Of Services</li>
        </ul>
      </div>

    </div>
  )
}

export default Footer
