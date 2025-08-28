import React, { useState } from "react";
import { useEffect } from "react";
import "./components.css";
import EditProduct from "./EditProdyuct";
import DeleteProduct from "./DeleteProduct";
import ViewProduct from "./ViewProduct";
function Product() {
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState("add");
  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    quantity: "",
    image: null,
  });




   useEffect(() => {
    fetch("http://localhost:5000/api/get_category_names")
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setCategories(data.result); // result is array of rows from DB
        }
      })
      .catch((err) => console.error("Error fetching categories:", err));
  }, []);


  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setProduct({
      ...product,
      [name]: files ? files[0] : value,
    });
  };

 const handleSubmit_add = async (e) => {
  e.preventDefault();
  const find_product=await fetch("http://localhost:5000/api/find_product",{
      method:"POST",
      headers:{'Content-type':'application/json'},
      body:JSON.stringify({name:product.name})
    })
    const find_product_result= await find_product.json();
    if(find_product_result.status==='failed'){
          try {
            const formData = new FormData();
            formData.append("name", product.name);
            formData.append("category", product.category);
            formData.append("price", product.price);
            formData.append("description", product.description);
            formData.append("quantity", product.quantity);
            if (product.image) {
              formData.append("image", product.image);
            }
            
            const response = await fetch("http://localhost:5000/api/create_product", {
              method: "POST",
              body: formData, // browser sets headers for multipart/form-data automatically
            });

            const data = await response.json();

            if (response.ok) {
              alert("✅ Product added successfully!");
              console.log("Server response:", data);

              // reset form
              setProduct({
                name: "",
                category: "",
                price: "",
                description: "",
                quantity: "",
                image: null,
              });
            } else {
              alert("❌ Failed to add product: " + (data.error || "Unknown error"));
            }
          
          } catch (err) {
            console.error("Error adding product:", err);
            alert("❌ Error adding product");
          }
        }
        else if(find_product_result.status==='success'){
          alert('product with the name already exists');
        }

};


  return (
    <div className="add-product-container">
      {/* ===== Navbar ===== */}
      <nav className="product-navbar">
        <h2>Product</h2>
        <div className="product-navbar-right">
          <button className="nav-button" onClick={() => setActiveTab("add")}>Add</button>
          <button className="nav-button" onClick={() => setActiveTab("edit")}>Edit</button>
          <button className="nav-button" onClick={() => setActiveTab("delete")}>Delete</button>
          <button className="nav-button" onClick={() => setActiveTab("view")}>View</button>
        </div>
      </nav>

      {/* ===== Show Add Form ===== */}
      {activeTab === "add" && (
        <div className="product-dashboard-card">
          <h2>Add Product</h2>
          <form onSubmit={handleSubmit_add} className="form">
            <label>
              Product Name:
              <input
                type="text"
                name="name"
                value={product.name}
                onChange={handleChange}
                required
              />
            </label>

           <label>
                  Category:
                  <select
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Select Category --</option>
                    {categories.map((cat, index) => (
                      <option key={index} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </label>


            <label>
              Price:
             <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleChange}
                required
                min="1"   // ensures value must be >= 1
              />

            </label>

            <label>
              Description:
              <textarea
                name="description"
                value={product.description}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Quantity:
              <input
                type="number"
                name="quantity"
                value={product.quantity}
                onChange={handleChange}
                min="1"
                required
              />
            </label>

            <label>
              Upload Image:
              <input
                type="file"
                name="image"
                accept=".jpeg,.jpg,.png"
                onChange={handleChange}
                required
              />
            </label>

            <button type="submit" className="submit-btn">
              Add Product
            </button>
          </form>
        </div>
      )}

      {/* Placeholders for other tabs */}
      {activeTab === "edit" && <EditProduct/>}
      {activeTab === "delete" && <DeleteProduct/>}
      {activeTab === "view" && <ViewProduct/>}
    </div>
  );
}

export default Product;