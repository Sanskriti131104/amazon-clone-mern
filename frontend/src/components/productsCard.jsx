// frontend/src/components/productsCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useStateValue } from '../StateProvider'; // Importing your context provider hook
import './productsCard.css';

function ProductCard({ id, title, description, price, originalPrice, discount, rating, image, isPrime }) {
  const [{}, dispatch] = useStateValue(); // Accessing the dispatch data stream

  const addToBasket = () => {
    // Dispatch the exact item object structural layout your reducer expects
    dispatch({
      type: 'ADD_TO_BASKET',
      item: {
        id: id,
        title: title,
        description: description,
        price: price,
        originalPrice: originalPrice,
        discount: discount,
        rating: rating,
        image: image,
        isPrime: isPrime,
        quantity: 1 // Defaults item entry quantity count on initial add action
      },
    });
  };

  return (
    <div className="productCard">
      {discount > 0 && <span className="productCard__discountBadge">-{discount}%</span>}
      
      <div className="productCard__imageContainer">
        <img src={image} alt={title} className="productCard__image" />
      </div>

      <div className="productCard__details">
        <h3 className="productCard__title">{title}</h3>
        {description && <p className="productCard__description">{description}</p>}
        
        <div className="productCard__rating">
          {Array(rating || 5).fill().map((_, i) => <span key={i}>⭐</span>)}
        </div>

        <div className="productCard__priceRow">
          <span className="productCard__currentPrice">
            <small>$</small><strong>{price}</strong>
          </span>
          {originalPrice && <span className="productCard__originalPrice">${originalPrice}</span>}
        </div>

        {isPrime && (
          <div className="productCard__primeBadge">
            <span className="productCard__primeText">✓ prime</span>
          </div>
        )}

        <div className="productCard__actions">
          {/* Linked to our context state trigger function */}
          <button onClick={addToBasket} className="productCard__addBtn">Add to Cart</button>
          <Link to={`/product/${id}`} className="productCard__viewBtn" style={{ textDecoration: 'none', textAlign: 'center', display: 'block' }}>
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;