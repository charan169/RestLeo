import React, { useState, useEffect } from "react";
import "./components.css";

function UserViewProduct({ searchQuery,category,onAddToCart }) {
  const [products, setProducts] = useState([]);
  console.log('from userviewproduct category=',category);
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("http://localhost:5000/api/get_all_products");
        const data = await res.json();

        if (data.status === "success") {
          setProducts(data.products);
        } else {
          console.error("Failed to fetch products:", data);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    }

    fetchProducts();
  }, []);

  // 🔹 Apply search filter
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="card-grid">
      {filteredProducts.map((item, index) => (
        <div className="dashboard-card" key={index}>
          {item.image && (
            <img
              src={`data:image/jpeg;base64,${item.image}`}
              alt={item.name}
              className="card-image"
            />
          )}
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>   
          
          {/* 🔹 Add to cart button */}
          <button className="nav-button" onClick={() => onAddToCart(item)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default UserViewProduct;
