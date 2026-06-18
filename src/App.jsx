import Header from "./Components/Header";
import Product from "./Components/Product";
import Footer from "./Components/Footer";

import banner from "./assets/banner.jpg";

import iphone14 from "./assets/iphone14.png";
import laptop from "./assets/laptop.png";
import headphone from "./assets/headphone.png";
import smartwatch from "./assets/smartwatche.png";
import shoes from "./assets/shoes.png";
import backpack from "./assets/backpack.png";

import "./App.css";

function App() {
  return (
    <>
      <Header />

      <div className="banner">
        <img src={banner} alt="Amazon Banner" />
      </div>

      <h2 className="section-title">🔥 Today's Deals</h2>

      <div className="products-container">
        <Product
          name="iPhone 14"
          price="70000"
          image={iphone14}
        />

        <Product
          name="Laptop"
          price="50000"
          image={laptop}
        />

        <Product
          name="Headphones"
          price="2000"
          image={headphone}
        />
      </div>

      <h2 className="section-title">⭐ Best Sellers</h2>

      <div className="products-container">
        <Product
          name="Smart Watch"
          price="5000"
          image={smartwatch}
        />

        <Product
          name="Shoes"
          price="3000"
          image={shoes}
        />

        <Product
          name="Backpack"
          price="1500"
          image={backpack}
        />
      </div>

      <Footer />
    </>
  );
}

export default App;