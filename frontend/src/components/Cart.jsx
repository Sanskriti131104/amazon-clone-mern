// frontend/src/components/Cart.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import CartItem from './CartItem';
import OrderSummary from './OrderSummary';
import './Cart.css';

function Cart({ cartItems, onUpdateQty, onDelete }) {
  const totalItems = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotal = cartItems.reduce((acc, curr) => acc + (curr.price * curr.quantity), 0);
  const discount = cartItems.length > 0 ? 10.00 : 0.00; 
  const shipping = 0.00; 
  const tax = subtotal * 0.05; 
  const grandTotal = (subtotal - discount + shipping + tax) > 0 ? (subtotal - discount + shipping + tax) : 0;

  const billingSummary = { subtotal, discount, shipping, tax, grandTotal, totalItems };

  return (
    <div className="cart">
      {cartItems.length > 0 ? (
        <div className="cart__container">
          <div className="cart__left">
            <div className="cart__header">
              <h1>Shopping Cart</h1>
              <span className="cart__priceHeader">Price</span>
            </div>

            <div className="cart__itemsList">
              {cartItems.map((item) => (
                <CartItem 
                  key={item.id} 
                  item={item} 
                  onUpdateQty={onUpdateQty} 
                  onDelete={onDelete}
                />
              ))}
            </div>

            <div className="cart__footerSubtotal">
              Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''}): <strong>${subtotal.toFixed(2)}</strong>
            </div>
          </div>

          <div className="cart__right">
            <OrderSummary summaryData={billingSummary} />
          </div>
        </div>
      ) : (
        <div className="cart__emptyState">
          <div className="cart__emptyCard">
            <div className="cart__emptyImageContainer">
              <img src="https://m.media-amazon.com/images/G/01/cart/empty/kettle-desaturated._CB445243794_.svg" alt="Empty" />
            </div>
            <div className="cart__emptyDetails">
              <h2>Your Amazon Cart is empty.</h2>
              <p>Your Shopping Cart lives to serve. Give it purpose — fill it with goodies!</p>
              <Link to="/" className="cart__continueBtn">Continue Shopping</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;