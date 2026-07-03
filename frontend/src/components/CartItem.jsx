// frontend/src/components/CartItem.jsx
import React from 'react';
import './CartItem.css';

function CartItem({ item, onUpdateQty, onDelete }) {
  return (
    <div className="cartItem">
      {/* Left: Product Image */}
      <div className="cartItem__imageContainer">
        <img src={item.image} alt={item.title} />
      </div>

      {/* Right: Detailed Product Content Column */}
      <div className="cartItem__info">
        <div className="cartItem__headerRow">
          <h2 className="cartItem__title">{item.title}</h2>
          <div className="cartItem__priceContainer">
            <span className="cartItem__price">${item.price}</span>
            {item.originalPrice && (
              <span className="cartItem__originalPrice">${item.originalPrice}</span>
            )}
          </div>
        </div>

        <p className="cartItem__description">{item.description}</p>
        <span className="cartItem__stockStatus">In Stock</span>

        {item.isPrime && (
          <div className="cartItem__primeBadge">
            <span>✓ prime</span> <small>Eligible for FREE Shipping</small>
          </div>
        )}

        {/* Bottom row containing interactive controls */}
        <div className="cartItem__actionsRow">
          <div className="cartItem__qtySelector">
            <button className="qtyBtn" onClick={() => onUpdateQty(item.id, item.quantity - 1)}>-</button>
            <span className="qtyValue">{item.quantity}</span>
            <button className="qtyBtn" onClick={() => onUpdateQty(item.id, item.quantity + 1)}>+</button>
          </div>
          
          <span className="verticalDivider">|</span>
          <button className="cartItem__actionLinkBtn" onClick={() => onDelete(item.id)}>Delete</button>
          
          <span className="verticalDivider">|</span>
          <button className="cartItem__actionLinkBtn">Save for later</button>
          
          <span className="verticalDivider">|</span>
          <button className="cartItem__actionLinkBtn seeMore">See more like this</button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;