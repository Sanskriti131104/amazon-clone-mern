// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header'; // Double-check case if needed
import Home from './components/Home';     // Double-check case if needed
import ProductList from './components/productlist.jsx';
import ProductDetail from './components/ProductDetail.jsx';
import Checkout from './components/checkout.jsx'; 
import CheckoutForm from './components/CheckoutForm.jsx';
import OrderSuccess from './components/OrderSuccess.jsx';
import Login from './components/login.jsx';
import Signup from './components/signup.jsx';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          <Route path="/products" element={<><Header /><ProductList /></>} />
          <Route path="/product/:id" element={<><Header /><ProductDetail /></>} />
          
          <Route path="/checkout" element={<><Header /><Checkout /></>} />
          <Route path="/shipping-checkout" element={<><Header /><CheckoutForm /></>} />
          <Route path="/order-success" element={<><Header /><OrderSuccess /></>} />
          
          <Route path="/" element={<><Header /><Home /></>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;