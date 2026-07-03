// frontend/src/components/productlist.jsx
import React from 'react';
import { localProducts } from '../productData'; // Up one folder to src/productData
import ProductCard from './productsCard'; // Crucial Fix: Added 's' to match your actual filename productsCard.jsx
import './productlist.css';

function ProductList() {
  return (
    <div className="productList">
      {/* Structural Mini Search Filter Bar Mockup */}
      <div className="productList__topFilterBar">
        <div className="productList__searchContainer">
          <input type="text" placeholder="Search within department tags..." disabled />
          <button disabled>Go</button>
        </div>
        <div className="productList__sortContainer">
          <span>Sort by: </span>
          <select disabled>
            <option>Featured Items</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Avg. Customer Review</option>
          </select>
        </div>
      </div>

      <div className="productList__mainSection">
        {/* Left Interactive Category Sidebar UI */}
        <aside className="productList__sidebar">
          <h3>Department</h3>
          <ul>
            <li className="active">All Categories</li>
            <li>Electronics</li>
            <li>Furniture</li>
            <li>Wearables</li>
            <li>Fitness</li>
          </ul>

          <h3>Customer Review</h3>
          <ul className="ratingFilter">
            <li>⭐⭐⭐⭐⭐ & Up</li>
            <li>⭐⭐⭐⭐☆ & Up</li>
            <li>⭐⭐⭐☆☆ & Up</li>
          </ul>

          <h3>Price Budget</h3>
          <ul>
            <li>Under $25</li>
            <li>$25 to $100</li>
            <li>$100 to $200</li>
            <li>$200 & Above</li>
          </ul>
        </aside>

        {/* Right Dynamic Column Product Grid Layout */}
        <div className="productList__grid">
          {localProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              description={product.description}
              price={product.price}
              originalPrice={product.originalPrice}
              discount={product.discount}
              rating={product.rating}
              image={product.image}
              isPrime={product.isPrime}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductList;