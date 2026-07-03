// frontend/src/components/Home.jsx
import React from "react";
import ProductCard from "./productsCard";
import "./Home.css";

function Home({ onAddToCart }) {
  return (
    <div className="home">
      <div className="home__container">
        <img
          className="home__image"
          src="https://images-eu.ssl-images-amazon.com/images/G/02/digital/video/merch2016/Hero/Covid19/Generic/GWBleedingHero_ENG_COVIDUPDATE__XSite_1500x600_PV_en-GB._CB428684220_.jpg"
          alt="Banner"
        />

        <div className="home__row">
          <ProductCard
            id="12321341"
            title="The Lean Startup: How Constant Innovation Creates Radically Successful Businesses"
            price={11.96}
            originalPrice={14.99}
            discount={20}
            rating={5}
            image="https://images-na.ssl-images-amazon.com/images/I/51Zymoq7UnL._SX325_BO1,204,203,200_.jpg"
            isPrime={true}
            onAddToCart={onAddToCart}
          />
          <ProductCard
            id="49538094"
            title="Kenwood kMix Stand Mixer for Baking, Stylish Kitchen Mixer with K-beater, Dough Hook and Whisk, 5 Litre Glass Bowl"
            price={239.0}
            originalPrice={299.00}
            discount={20}
            rating={4}
            image="https://images-na.ssl-images-amazon.com/images/I/81O%2BGNdkzKL._AC_SX450_.jpg"
            isPrime={false}
            onAddToCart={onAddToCart}
          />
        </div>

        <div className="home__row">
          <ProductCard
            id="4903850"
            title="Fitbit Charge 4 Fitness and Activity Tracker with Built-in GPS, Heart Rate, Sleep & Swim Tracking"
            price={199.99}
            originalPrice={199.99}
            discount={0}
            rating={3}
            image="https://images-na.ssl-images-amazon.com/images/I/71Swqqe7XAL._AC_SX466_.jpg"
            isPrime={true}
            onAddToCart={onAddToCart}
          />
          <ProductCard
            id="23445930"
            title="Amazon Echo (3rd generation) | Smart speaker with Alexa, Charcoal Fabric"
            price={98.99}
            originalPrice={119.99}
            discount={17}
            rating={5}
            image="https://media.very.co.uk/m/80/1/digital/media/74/14/78/74147814_212003_1215_74147814.jpg"
            isPrime={true}
            onAddToCart={onAddToCart}
          />
          <ProductCard
            id="32543543"
            title="New Apple iPad Pro (12.9-inch, Wi-Fi, 128GB) - Space Grey (4th Generation)"
            price={598.99}
            originalPrice={649.00}
            discount={8}
            rating={4}
            image="https://images-na.ssl-images-amazon.com/images/I/816ctt5WV5L._AC_SX385_.jpg"
            isPrime={false}
            onAddToCart={onAddToCart}
          />
        </div>
      </div>
    </div>
  );
}

export default Home;