import { useState } from "react";
import products from "./products";

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  function addToCart(product) {
    setCart([...cart, product]);
  }
  function removeFromCart(index) {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  }
  let totalPrice = 0;
  for (let i = 0; i < cart.length; i++) {
    totalPrice = totalPrice + cart[i].price;
  }
  const filteredProducts = products.filter(function (item) {
    return item.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="container">
      <h1>Mini E-Commerce</h1>

      <input
        type="text"
        placeholder="Search product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        />

      <h2>Products</h2>
      {filteredProducts.length === 0 && <p>No product found</p>}

      <div className="grid">
        {filteredProducts.map(function(item){
          return (
            <div className="card" key={item.id}>
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>
              <p>Category: {item.category}</p>
              <p>{item.stock > 0 ? "In Stock" : "Out of Stock"}</p>
              <button
                disabled={item.stock === 0}
                onClick={() => addToCart(item)}>

                Add to Cart
              </button>
            </div>
          );
        })}
      </div>
      
      <h2>Cart</h2>
      {cart.length === 0 && <p>Cart is empty</p>}
      {cart.map(function (item, index){
        return (
          <div key={index}>
            {item.name} - ₹{item.price}
            <button onClick={() => removeFromCart(index)}>
              Remove
            </button>
          </div>
        );
      })}

      <p>Total Items: {cart.length}</p>
      <p>Total Price: ₹{totalPrice}</p>
    </div>
  );
}

export default App;