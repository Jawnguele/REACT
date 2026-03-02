import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from './Pages/About';
import Home from './Pages/Home';
import Details from './Pages/Details';
import Items  from './Pages/Items';
import Navbar from './Components/Navbar';

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/details" element={<Details />} />
        <Route path="/items" element={<Items />} />
      </Routes>

    </BrowserRouter>
{/* 
    <About />
    <Home />
    <Details />
    <Items />  */}

    
    </>
  )
}

export default App