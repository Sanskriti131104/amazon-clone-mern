// frontend/src/components/OrderSummary.jsx
import React from 'react';
import './OrderSummary.css';

function OrderSummary({ summaryData }) {
  const { subtotal, discount, shipping, tax, grandTotal, totalItems } = summaryData;

  return (
    <div className="orderSummary">
      {/* Free Shipping Alert Checkbox UI Layout */}
      <div className="orderSummary__shippingNotice">
        <span className="checkCircle">✓</span>
        <p>Your order qualifies for <strong>FREE Shipping</strong>. Choose this option at checkout details.</p>
      </div>

      <h3 className="orderSummary__heading">Order Summary</h3>

      <div className="orderSummary__row">
        <span>Items ({totalItems}):</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="orderSummary__row discountText">
        <span>Promotion Applied:</span>
        <span>-${discount.toFixed(2)}</span>
      </div>

      <div className="orderSummary__row">
        <span>Shipping & Handling:</span>
        <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
      </div>

      <div className="orderSummary__row">
        <span>Estimated Tax:</span>
        <span>${tax.toFixed(2)}</span>
      </div>

      <hr className="orderSummary__divider" />

      <div className="orderSummary__row grandTotalRow">
        <span>Order Total:</span>
        <span>${grandTotal.toFixed(2)}</span>
      </div>

      <button className="orderSummary__checkoutBtn">
        Proceed to Checkout
      </button>

      <div className="orderSummary__giftOption">
        <input type="checkbox" id="giftCheck" />
        <label htmlFor="giftCheck">This order contains a gift item</label>
      </div>
    </div>
  );
}

export default OrderSummary;