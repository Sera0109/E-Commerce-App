import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/header";
import ProductList from "./components/productlist";
import Cart from "./components/cart";

function App() {
  const products = [
    { id: 1, name: "Laptop", price: 50000, image: "https://cdn.mos.cms.futurecdn.net/zBTcxtwtWhBVQjeNDpxSu8-1920-80.jpg" },
    { id: 2, name: "Shoes", price: 5000, image:"https://i5.walmartimages.com/seo/Skechers-Women-s-Summits-Cool-Classic-Slip-on-Athletic-Sneaker-Wide-Width-Available_0411c120-7603-4d0f-82b2-bb53e58bbeac.e44367126646dd4ce7fd8b4d45b8718e.jpeg" },
    { id: 3, name: "Headphones", price: 8000, image: "https://m.media-amazon.com/images/I/71wJqHHazrL.jpg" },
    { id: 4, name: "Watch", price: 5000, image: "https://www.luxerwatches.ca/media/catalog/product/cache/1/image/1200x/040ec09b1e35df139433887a97daa66f/e/s/es3352.jpg" },
    { id: 5, name: "Mobile", price: 25000, image: "https://iconicmnl.com/wp-content/uploads/2024/03/Nothing-Introduces-Phone-2a-White.jpg" },
    { id: 6, name: "Kurta Set", price: 800, image: "https://i.etsystatic.com/24380682/r/il/65f809/4641979777/il_794xN.4641979777_l5e2.jpg" },
    { id: 7, name: "Sandals", price: 2500, image: "https://www.crocs.in/media/catalog/product/2/0/206453_07h_alt100.jpg?optimize=medium&bg-color=255%2C255%2C255&fit=cover&height=1280&width=1600&auto=webp&format=pjpg" },
    { id: 8, name: "Sunglasses", price: 1800, image: "https://rukminim2.flixcart.com/image/612/612/kua4r680/sunglass/b/r/c/nbp357bk4-one-size-fits-all-fastrack-original-imag7fh5uaqt4jcm.jpeg?q=70" },
    { id: 9, name: "Camera", price: 35000, image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6323/6323758cv13d.jpg" }
  ];

  const [cartItems, setCartItems] = useState([]);

  function addToCart(product) {
    setCartItems([...cartItems, product]);
  }

  function removeFromCart(index) {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
  }

  return (
    <>
      <Header cartCount={cartItems.length} />

      <Routes>
        <Route
          path="/"
          element={<ProductList products={products} addToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} />}
        />
      </Routes>
    </>
  );
}

export default App;