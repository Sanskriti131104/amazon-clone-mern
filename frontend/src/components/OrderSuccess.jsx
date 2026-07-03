// frontend/src/components/OrderSuccess.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './OrderSuccess.css';

function OrderSuccess() {
  // Generate a mock Amazon-style tracking ID string
  const generatedMockOrderID = "403-" + Math.floor(1000000 + Math.random() * 9000000) + "-" + Math.floor(1000000 + Math.random() * 9000000);

  return (
    <div className="orderSuccess">
      <div className="orderSuccess__card">
        <div className="orderSuccess__iconCircle">✓</div>
        
        <h1 className="orderSuccess__thankYou">Thank you, your order has been placed!</h1>
        <p className="orderSuccess__subtext">An email confirmation has been sent to your inbox.</p>
        
        <div className="orderSuccess__detailsBox">
          <span className="orderSuccess__orderIdLabel">Order ID:</span>
          <strong className="orderSuccess__orderIdNumber">{generatedMockOrderID}</strong>
        </div>

        <p className="orderSuccess__shippingPrompt">You can monitor your simulated delivery milestones inside your dashboard panel.</p>
        
        <Link to="/" className="orderSuccess__shopBtn">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;