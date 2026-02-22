import React, { useState } from "react";
import "./components.css";
import UserList from "./UserList";
import Register from "./Register"
import DeleteUser from "./DeleteUser";
import EditUser from "./EditUser";
import AcceptUser from "./AcceptUser"
//import DeleteCategory from "./DeleteCategory";
//import ViewCategory from "./ViewCategory";
function Category() {
  const [activeTab, setActiveTab] = useState("view");
  const [category, setCategory] = useState({
    name: "",
    description: "",
    image: null,
  });


 /* const handleChange = (e) => {
    const { name, value, files } = e.target;
    setCategory({
      ...category,
      [name]: files ? files[0] : value,
    });
  };*/

 /*const handleSubmit_add = async (e) => {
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

};*/


  return (
    <div className="add-product-container">
      {/* ===== Navbar ===== */}
      <nav className="product-navbar">
        <h2>Users</h2>
        <div className="product-navbar-right">
          <button className="nav-button" onClick={() => setActiveTab("acceptuser")}>Accept User</button>
          <button className="nav-button" onClick={() => setActiveTab("add")}>Add</button>
          <button className="nav-button" onClick={() => setActiveTab("edit")}>Edit</button>
          <button className="nav-button" onClick={() => setActiveTab("delete")}>Delete</button>
          <button className="nav-button" onClick={() => setActiveTab("view")}>View</button>

        </div>
      </nav>

      {/* ===== Show Add Form ===== */}
      {activeTab ==="acceptuser" && <AcceptUser/>}
      {activeTab === "add" && <Register onClose={() => setActiveTab("view")} />}
      
      {/* Placeholders for other tabs */}
      {activeTab === "edit" && <EditUser/>}
      {activeTab === "delete" && <DeleteUser/>}
      {activeTab === "view" && <UserList/>}
    </div>
  );
}

export default Category;