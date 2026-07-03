// frontend/src/components/Subtotal.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStateValue } from '../StateProvider';
import './Subtotal.css';

function Subtotal() {
  const navigate = useNavigate();
  const [{ basket }] = useStateValue();

  // Dynamically count total quantity of items in the basket
  const getBasketTotalItems = (basket) => 
    basket?.reduce((amount, item) => amount + (item.quantity || 1), 0);

  // Dynamically compute the cumulative subtotal price
  const getBasketTotalAmount = (basket) => 
    basket?.reduce((amount, item) => amount + (item.price * (item.quantity || 1)), 0);

  return (
    <div className="subtotal">
      <div className="subtotal__shippingNotice">
        <span className="subtotal__checkCircle">✓</span>
        <p>
          Your order qualifies for <strong>FREE Shipping</strong>. 
          Select this option at checkout for standard delivery.
        </p>
      </div>

      <p className="subtotal__title text-xs">
        Subtotal ({getBasketTotalItems(basket)} items):{' '}
        <strong>${getBasketTotalAmount(basket).toFixed(2)}</strong>
      </p>

      <small className="subtotal__gift">
        <input type="checkbox" id="giftCheck" /> 
        <label htmlFor="giftCheck">This order contains a gift item</label>
      </small>

      {/* CLICK REDIRECT LINK TO TODAY'S NEW SHIPPING DETAILS PAGE */}
      <button 
        onClick={() => navigate('/shipping-checkout')} 
        className="subtotal__btn"
        disabled={basket?.length === 0}
      >
        Proceed to Checkout
      </button>
    </div>
  );
}

export default Subtotal;