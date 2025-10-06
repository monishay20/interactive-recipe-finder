import React, { useRef, useState, useEffect } from 'react'
import Navbar from './Components/Navbar/Navbar.jsx'
import Hero from './Components/Hero/Hero.jsx'
import Recipe from './Components/Recipe/Recipe.jsx'
import Smart from './Components/Smart/Smart.jsx'
import Footer from './Components/Footer/Footer.jsx'
import SearchIngredients from './Components/SearchIngredients/SearchIngredients.jsx'
import Result from './Components/Result/Result.jsx';
import { Routes, Route } from 'react-router-dom'

const App = () => {

  const [searchQuery, setSearchQuery] = useState("");
  const recipeRef = useRef(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // load saved theme
    if (localStorage.getItem('theme') === 'dark') {
      setDarkMode(true);
      document.body.classList.add('dark');
    }
  }, []);

  // Apply/remove dark mode class
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);


  // Called when user searches
  const handleSearch = (query) => {
    setSearchQuery(query);

    // scroll to recipe section
    setTimeout(() => {
      recipeRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };


  return (
    <div className='w-screen h-screen'>
      {/* Pass darkMode and setDarkMode */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={
          <div>
            <Hero onSearch={handleSearch} />
            <SearchIngredients />

            <div ref={recipeRef}>
              <Recipe searchQuery={searchQuery} />
            </div>
            <Smart />
            
          </div>
        } />
        
        {/* Result Page */}
        <Route path="/result" element={<Result />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App;

