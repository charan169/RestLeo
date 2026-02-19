import React, { useState, useEffect } from 'react';
import UserViewProduct from './UserViewProduct';
import "./components.css";

function UserviewCategory({searchQuery,onAddToCart}) {
  const [categories, setCategories] = useState([]);
  const [products,showProducts]=useState(false);
  const [category_name,set_category_name]=useState('');

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('http://localhost:5000/api/get_all_categories');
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

  const handleCardClick = (item) => {
  console.log("Card clicked:", item.name);
  showProducts(true);
  set_category_name(item.name);
  // Example: Navigate or show details
  // navigate(`/details/${item.id}`);
  // or open a modal
};

  return (
    <main className="custom-dashboard-content">
         
     { !products && (<div className="card-grid">
        {categories.map((item, index) => (
          <div className="dashboard-card" key={index}  onClick={() => handleCardClick(item)}>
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
    </div>)}
    {products && (<UserViewProduct searchQuery={searchQuery}  category={category_name} onAddToCart={onAddToCart}/>)}
    </main>
  );
}

export default UserviewCategory;
