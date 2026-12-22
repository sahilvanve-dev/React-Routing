import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about";
import Login from "./pages/login";
import Contact from "./pages/contact";
import Navbar2 from "./components/Navbar2";




function App() {
  
  
  return (
    <div className="h-screen bg-black text-white">
      <Navbar/>
      <Navbar2/>

      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/about" element={<About/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
      </Routes>




      <Footer/>
    </div>
    

    
  );
}

export default App;