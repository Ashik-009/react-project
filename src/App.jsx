import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Login from './Authentificatiions/login';
import Register from './Authentificatiions/Register';
import Navbar from './Pages/Navbar';
import Allproducts from './Pages/Allproducts';
import Singleproduct from './Pages/Singleproduct';
import Tablets from './Pages/Tablets';
import ForgotPassword from './Pages/ForgotPassword';



const App = () => {
  return (
    <div>

      <Navbar/>

      <Routes>
        
        <Route path="/" element={<Home/>} />
        <Route path="/About" element={<About/>} />
        <Route path="/Login" element={<Login/>} />
        <Route path="/Register" element={<Register/>} />
        <Route path="/Tablets" element={<Tablets/>} />
        <Route path='/' element={<Allproducts/>} />
        <Route path='/Single/:id' element={<Singleproduct/>} />
        <Route path='/ForgotPassword' element={<ForgotPassword/>} />

      </Routes>
    
    </div>
  );
};

export default App;