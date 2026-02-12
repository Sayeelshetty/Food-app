import React, { useState } from 'react'
import './home.css'
import Header from '../../Header/Header.jsx'
import ExploreMenu from '../../ExploreMenu/ExploreMenu.jsx';
import FoodDisplay from '../../FoodDisplay/FoodDisplay.jsx';
import AppDownload from '../../AppDownload/AppDownload.jsx';
const Home = () => {
    const [category,setcategory]=useState("All")

  return (
    <div>
        <Header />
        <ExploreMenu category={category} setcategory={setcategory}/>
        <FoodDisplay category={category}/>
        <AppDownload />
    </div>
  )
}

export default Home
