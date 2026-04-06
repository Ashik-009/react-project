import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Login from './Authentificatiions/Login';
import Register from './Authentificatiions/Register';
import Navbar from './Pages/Navbar';
import Allproducts from './Pages/Allproducts';
import Singleproduct from './Pages/Singleproduct';
import Tablets from './Pages/Tablets';
import ForgotPassword from './Pages/ForgotPassword';
import OrderPage from './Pages/Orderpage';
import FAQ from './Pages/FAQ';
import ContactUs from './Pages/ContactUs';
import PrivacyPolicy from './Pages/PrivacyPolicy';
import TermsOfService from './Pages/TermsOfService';
import Dashboard from './Pages/Dashboard';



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
        <Route path='/Allproducts' element={<Allproducts/>} />
        <Route path='/Single/:id' element={<Singleproduct/>} />
        <Route path='/ForgotPassword' element={<ForgotPassword/>} />
        <Route path='/OrderPage' element={<OrderPage/>}/>
        <Route path='/FAQ' element={<FAQ/>}/>
        <Route path='/ContactUs' element={<ContactUs/>}/>
        <Route path='/PrivacyPolicy' element={<PrivacyPolicy/>}/>
        <Route path='/TermsOfService' element={<TermsOfService/>}/>
        <Route path='/Dashboard' element={<Dashboard/>}/>

      </Routes>
    
    </div>
  );
};

export default App;