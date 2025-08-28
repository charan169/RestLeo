import React, { useState } from "react";
import "./components.css";
import EditCategory from "./EditCategory";
import DeleteCategory from "./DeleteCategory";
import ViewCategory from "./ViewCategory";
function Category() {
  const [activeTab, setActiveTab] = useState("add");
  const [category, setCategory] = useState({
    name: "",
    description: "",
    image: null,
  });


  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setCategory({
      ...category,
      [name]: files ? files[0] : value,
    });
  };

 const handleSubmit_add = async (e) => {
  e.preventDefault();
  const find_product=await fetch("http://localhost:5000/api/find_category",{
      method:"POST",
      headers:{'Content-type':'application/json'},
      body:JSON.stringify({name:category.name})
    })
    const find_product_result= await find_product.json();
    if(find_product_result.status==='failed'){
          try {
            const formData = new FormData();
            formData.append("name", category.name);
            formData.append("description", category.description);
            if (category.image) {
              formData.append("image", category.image);
            }
            
            const response = await fetch("http://localhost:5000/api/create_category", {
              method: "POST",
              body: formData, // browser sets headers for multipart/form-data automatically
            });

            const data = await response.json();

            if (response.ok) {
              alert("✅ Category added successfully!");
              console.log("Server response:", data);

              // reset form
              setCategory({
                        name: "",
                        description: "",
                        image: null,
                        });

            } else {
              alert("❌ Failed to add category: " + (data.error || "Unknown error"));
            }
          
          } catch (err) {
            console.error("Error adding category:", err);
            alert("❌ Error adding category");
          }
        }
        else if(find_product_result.status==='success'){
          alert('category with the name already exists');
        }

};


  return (
    <div className="add-product-container">
      {/* ===== Navbar ===== */}
      <nav className="product-navbar">
        <h2>Category</h2>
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
          <h2>Add Category</h2>
          <form onSubmit={handleSubmit_add} className="form">
            <label>
              Category Name:
              <input
                type="text"
                name="name"
                value={category.name}
                onChange={handleChange}
                required
              />
            </label>


            <label>
              Description:
              <textarea
                name="description"
                value={category.description}
                onChange={handleChange}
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
              Add category
            </button>
          </form>
        </div>
      )}

      {/* Placeholders for other tabs */}
      {activeTab === "edit" && <EditCategory/>}
      {activeTab === "delete" && <DeleteCategory/>}
      {activeTab === "view" && <ViewCategory/>}
    </div>
  );
}

export default Category;