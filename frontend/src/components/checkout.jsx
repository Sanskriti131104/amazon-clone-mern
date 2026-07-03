// src/components/checkout.jsx
import React from 'react';
import { useStateValue } from '../StateProvider';
import Subtotal from './subtotal'; // Note: Your file panel shows lowercase 'subtotal.jsx'
import './checkout.css'; // Note: Your file panel shows lowercase 'checkout.css'

function Checkout() {
  const [{ basket }, dispatch] = useStateValue();

  const incrementItem = (item) => {
    dispatch({
      type: 'ADD_TO_BASKET',
      item: item,
    });
  };

  const decrementItem = (id) => {
    dispatch({
      type: 'DECREMENT_QUANTITY',
      id: id,
    });
  };

  const removeFromBasket = (id) => {
    dispatch({
      type: 'REMOVE_FROM_BASKET',
      id: id,
    });
  };

  return (
    <div className="checkout">
      <div className="checkout__left">
        <img
          className="checkout__ad"
          src="https://images-na.ssl-images-amazon.com/images/G/02/UK_CCMP/TM/OCC_Amazon1._CB423492668_.jpg"
          alt="Advertisement Banner"
        />

        <div>
          <h2 className="checkout__title">Your Shopping Basket</h2>
          
          {basket?.length === 0 ? (
            <p>You have no items in your basket. Go add some items to check them out!</p>
          ) : (
            basket.map((item) => (
              <div className="checkoutProduct" key={item.id}>
                <img className="checkoutProduct__image" src={item.image} alt={item.title} />
                <div className="checkoutProduct__info">
                  <p className="checkoutProduct__title">{item.title}</p>
                  <p className="checkoutProduct__price">
                    <small>$</small>
                    <strong>{item.price}</strong>
                  </p>
                  <div className="checkoutProduct__rating">
                    {Array(item.rating).fill().map((_, i) => <p key={i}>⭐</p>)}
                  </div>

                  <div className="checkoutProduct__quantityContainer">
                    <button onClick={() => decrementItem(item.id)} className="checkoutProduct__qtyBtn">-</button>
                    <span className="checkoutProduct__qtyDisplay">{item.quantity || 1}</span>
                    <button onClick={() => incrementItem(item)} className="checkoutProduct__qtyBtn">+</button>
                  </div>

                  <button onClick={() => removeFromBasket(item.id)} className="checkoutProduct__removeBtn">
                    Remove from Basket
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="checkout__right">
        <Subtotal />
      </div>
    </div>
  );
}

export default Checkout;