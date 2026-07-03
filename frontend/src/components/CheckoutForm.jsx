// frontend/src/components/CheckoutForm.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStateValue } from '../StateProvider';
import './CheckoutForm.css';

function CheckoutForm() {
  const [{ basket }] = useStateValue();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: '', mobileNumber: '', email: '', street: '', city: '', state: '', pincode: '', country: 'United States'
  });
  const [deliveryOption, setDeliveryOption] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('cod');

  // Value Calculations
  const totalItems = basket?.reduce((acc, curr) => acc + (curr.quantity || 1), 0) || 0;
  const subtotal = basket?.reduce((acc, curr) => acc + (curr.price * (curr.quantity || 1)), 0) || 0;
  const discount = subtotal * 0.10; 
  const shippingCharges = deliveryOption === 'express' ? 15.00 : 0.00;
  const tax = subtotal * 0.05;
  const grandTotal = subtotal - discount + shippingCharges + tax;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAddress(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    navigate('/order-success');
  };

  return (
    <div className="checkoutForm">
      <div className="checkoutForm__container">
        
        <form onSubmit={handlePlaceOrder} className="checkoutForm__left">
          {/* 1. SHIPPING ADDRESS */}
          <div className="checkoutForm__section">
            <h2 className="checkoutForm__heading">1. Shipping Address</h2>
            <div className="checkoutForm__grid">
              <div className="checkoutForm__inputGroup fullWidth">
                <label>Full Name</label>
                <input type="text" name="fullName" value={address.fullName} onChange={handleInputChange} required placeholder="John Doe" />
              </div>
              <div className="checkoutForm__inputGroup">
                <label>Mobile Number</label>
                <input type="tel" name="mobileNumber" value={address.mobileNumber} onChange={handleInputChange} required placeholder="123-456-7890" />
              </div>
              <div className="checkoutForm__inputGroup">
                <label>Email Address</label>
                <input type="email" name="email" value={address.email} onChange={handleInputChange} required placeholder="john@example.com" />
              </div>
              <div className="checkoutForm__inputGroup fullWidth">
                <label>Street Address</label>
                <input type="text" name="street" value={address.street} onChange={handleInputChange} required placeholder="123 Main St, Apt 4B" />
              </div>
              <div className="checkoutForm__inputGroup">
                <label>City</label>
                <input type="text" name="city" value={address.city} onChange={handleInputChange} required />
              </div>
              <div className="checkoutForm__inputGroup">
                <label>State / Region</label>
                <input type="text" name="state" value={address.state} onChange={handleInputChange} required />
              </div>
              <div className="checkoutForm__inputGroup">
                <label>Pincode / ZIP</label>
                <input type="text" name="pincode" value={address.pincode} onChange={handleInputChange} required />
              </div>
              <div className="checkoutForm__inputGroup">
                <label>Country</label>
                <select name="country" value={address.country} onChange={handleInputChange}>
                  <option value="United States">United States</option>
                  <option value="India">India</option>
                  <option value="United Kingdom">United Kingdom</option>
                </select>
              </div>
            </div>
          </div>

          {/* 2. DELIVERY OPTIONS */}
          <div className="checkoutForm__section">
            <h2 className="checkoutForm__heading">2. Delivery Options</h2>
            <div className="checkoutForm__delivery">
              <label className={`checkoutForm__radioLabel ${deliveryOption === 'standard' ? 'active' : ''}`}>
                <input type="radio" name="delivery" value="standard" checked={deliveryOption === 'standard'} onChange={() => setDeliveryOption('standard')} />
                <div>
                  <strong>Standard Delivery (FREE)</strong>
                  <p>Delivered within 3-5 business days.</p>
                </div>
              </label>
              <label className={`checkoutForm__radioLabel ${deliveryOption === 'express' ? 'active' : ''}`}>
                <input type="radio" name="delivery" value="express" checked={deliveryOption === 'express'} onChange={() => setDeliveryOption('express')} />
                <div>
                  <strong>Express Delivery ($15.00)</strong>
                  <p>Guaranteed overnight delivery.</p>
                </div>
              </label>
            </div>
          </div>

          {/* 3. PAYMENT METHOD */}
          <div className="checkoutForm__section">
            <h2 className="checkoutForm__heading">3. Payment Method</h2>
            <div className="checkoutForm__payment">
              <label><input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} /> <span>Cash on Delivery (COD)</span></label>
              <label><input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} /> <span>Credit/Debit Card</span></label>
              <label><input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} /> <span>UPI / Net Banking</span></label>
            </div>
          </div>
        </form>

        {/* RIGHT COLUMN: STICKY BILLING SUMMARY */}
        <div className="checkoutForm__right">
          <div className="checkoutForm__card">
            <button type="submit" onClick={handlePlaceOrder} className="checkoutForm__submitBtn">Place Your Order</button>
            <hr />
            <h3>Order Summary</h3>
            <div className="checkoutForm__row"><span>Items ({totalItems}):</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="checkoutForm__row discount"><span>Discount (10%):</span><span>-${discount.toFixed(2)}</span></div>
            <div className="checkoutForm__row"><span>Shipping:</span><span>{shippingCharges === 0 ? 'FREE' : `$${shippingCharges.toFixed(2)}`}</span></div>
            <div className="checkoutForm__row"><span>Tax (5%):</span><span>${tax.toFixed(2)}</span></div>
            <hr />
            <div className="checkoutForm__row total"><span>Order Total:</span><span>${grandTotal.toFixed(2)}</span></div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CheckoutForm;