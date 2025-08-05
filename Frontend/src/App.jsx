import {BrowserRouter, Routes, Route} from "react-router-dom";
import SelectPaymentType from "./pages/SelectPaymentType";
import Khalti from "./pages/Khalti";
import {Provider} from "react-redux"
import store from "./store/store"
import PaymentSuccess from "./pages/PaymentSuccess";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProductList from "./pages/product";
import React from "react";
import Home from "./pages/home";
import Footer from "./Component/Footer";
import Navbar from "./Component/Navbar";



function App() {

  return (
    <Provider store={store}>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/payment" element={<SelectPaymentType/>}/>
      <Route path="/khalti" element={<Khalti/>}/>
      <Route path="/success" element={<PaymentSuccess/>}/>
      <Route path="/Register" element={<Register/>}/>
      <Route path="/Login" element={<Login/>}/>
      <Route path="/products" element={<ProductList/>}/>
      <Route path="/" element={<Home/>}/>
      
    </Routes>
    <Footer />
    </BrowserRouter>
    
      
    </Provider>
  )
}

export default App