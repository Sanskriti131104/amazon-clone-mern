// frontend/src/components/ProductDetail.jsx
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { localProducts } from '../productData';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  // Find the current matching product from our local data array
  const product = localProducts.find((p) => p.id === id);

  // Fallback fallback if an invalid ID parameter is entered in the browser URL bar
  if (!product) {
    return (
      <div className="productDetail__notFound">
        <h2>Product not found inside local mock registry.</h2>
        <Link to="/products">Return to Product Catalog</Link>
      </div>
    );
  }

  // Get similar products within the same category to render at the bottom
  const similarProducts = localProducts.filter((p) => p.category === product.category && p.id !== product.id);

  const incrementQty = () => setQuantity((prev) => prev + 1);
  const decrementQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="productDetail">
      {/* Upper breadcrumb navigation link trail */}
      <div className="productDetail__breadcrumb">
        <Link to="/products">Electronics & Departments</Link> &gt; <span>{product.category}</span>
      </div>

      <div className="productDetail__main">
        {/* LEFT CONTAINER: Image Display Media Matrix */}
        <div className="productDetail__left">
          <div className="productDetail__thumbnails">
            <div className="productDetail__thumb active"><img src={product.image} alt="thumb" /></div>
            <div className="productDetail__thumb"><img src={product.image} alt="thumb" /></div>
            <div className="productDetail__thumb"><img src={product.image} alt="thumb" /></div>
          </div>
          <div className="productDetail__imageContainer">
            <img src={product.image} alt={product.title} className="productDetail__largeImage" />
          </div>
        </div>

        {/* CENTER CONTAINER: Product Text Specifications Info */}
        <div className="productDetail__center">
          <span className="productDetail__brand">Brand Store</span>
          <h1 className="productDetail__title">{product.title}</h1>
          
          <div className="productDetail__ratingRow">
            <div className="productDetail__stars">
              {Array(product.rating).fill().map((_, i) => <span key={i}>⭐</span>)}
            </div>
            <span className="productDetail__reviewCount">(1,248 global customer ratings)</span>
          </div>

          <hr />

          <div className="productDetail__priceInfo">
            <span className="productDetail__discount">-{product.discount}%</span>
            <span className="productDetail__price"><small>$</small>{product.price}</span>
          </div>
          <div className="productDetail__originalPriceRow">
            List Price: <span className="productDetail__crossedPrice">${product.originalPrice}</span>
          </div>

          {product.isPrime && (
            <div className="productDetail__prime">
              <span className="productDetail__primeBadge">✓ prime</span> <span>Free One-Day Shipping & Returns</span>
            </div>
          )}

          <hr />

          <div className="productDetail__descriptionSection">
            <h3>About this item</h3>
            <p className="productDetail__descriptionText">{product.description}</p>
            <ul className="productDetail__features">
              <li>Engineered using premium, high-fidelity components for extreme product lifecycle durability.</li>
              <li>Includes advanced ergonomics certified for continuous personal or professional workspace applications.</li>
              <li>Equipped with state-of-the-art sensory parameters optimized for clean device handshakes.</li>
            </ul>
          </div>
        </div>

        {/* RIGHT CONTAINER: Amazon Action Context Box */}
        <div className="productDetail__right">
          <div className="productDetail__buyBox">
            <span className="productDetail__buyBoxPrice"><small>$</small>{product.price}</span>
            <p className="productDetail__delivery">FREE delivery <strong>Tomorrow</strong>. Order within <span className="greenText">5 hrs 12 mins</span></p>
            
            <p className="productDetail__stockStatus">In Stock</p>

            <div className="productDetail__quantitySelector">
              <span>Qty:</span>
              <div className="qtyControls">
                <button onClick={decrementQty}>-</button>
                <span>{quantity}</span>
                <button onClick={incrementQty}>+</button>
              </div>
            </div>

            <button className="productDetail__cartBtn">Add to Cart</button>
            <button className="productDetail__buyNowBtn">Buy Now</button>

            <div className="productDetail__policies">
              <div><span>Ships from</span> <strong>Amazon Clone Logistics</strong></div>
              <div><span>Sold by</span> <strong>Retail Warehouse Direct</strong></div>
              <div><span>Returns</span> <strong className="linkStyle">Eligible for Return, Refund or Replacement within 30 days of receipt</strong></div>
            </div>
          </div>
        </div>
      </div>

      <hr className="sectionDivider" />

      {/* BOTTOM CONTAINER: Similar Recommended Products Section */}
      <div className="productDetail__similarSection">
        <h2>Products related to this item</h2>
        <div className="productDetail__similarGrid">
          {similarProducts.length > 0 ? (
            similarProducts.map((p) => (
              <div key={p.id} className="productDetail__similarCard">
                <img src={p.image} alt={p.title} />
                <h4>{p.title}</h4>
                <div className="similarPrice">${p.price}</div>
                <Link to={`/product/${p.id}`} className="similarViewBtn">View Product</Link>
              </div>
            ))
          ) : (
            <p className="noSimilarText">Loading matching structural product recommendations...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;