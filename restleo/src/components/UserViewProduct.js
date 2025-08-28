import React, { useState, useEffect } from 'react';
import "./components.css";

function UserViewProduct() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('http://192.168.0.151:5000/api/get_all_products');
        const data = await res.json();

        if (data.status === 'success') {
          setProducts(data.products);
        } else {
          console.error("Failed to fetch products:", data);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    }

    fetchProducts();
  }, []); // empty dependency = run once on mount

  return (
    <main className="custom-dashboard-content">
         
    <div className="card-grid">
      {products.map((item, index) => (
        <div className="dashboard-card" key={index}>
          {item.image && (
            <img
              src={`data:image/jpeg;base64,${item.image}`}
              alt={item.name}
              className='card-image'
            />
          )}
          <h3>{item.name}</h3>
          <p>Price: {item.price}</p>
          <p>Category: {item.category}</p>
        </div>
      ))}
    </div>
    </main>
  );
}

export default UserViewProduct;
