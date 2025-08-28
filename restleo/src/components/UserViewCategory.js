import React, { useState, useEffect } from 'react';
import "./components.css";

function UserviewCategory() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('http://192.168.0.151:5000/api/get_all_categories');
        const data = await res.json();

        if (data.status === 'success') {
          setCategories(data.products);
        } else {
          console.error("Failed to fetch categories:", data);
        }
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    }

    fetchProducts();
  }, []); // empty dependency = run once on mount

  return (
    <main className="custom-dashboard-content">
         
    <div className="card-grid">
      {categories.map((item, index) => (
        <div className="dashboard-card" key={index}>
          {item.image && (
            <img
              src={`data:image/jpeg;base64,${item.image}`}
              alt={item.name}
              className='card-image'
            />
          )}
          <h3>{item.name}</h3>
        </div>
      ))}
    </div>
    </main>
  );
}

export default UserviewCategory;
