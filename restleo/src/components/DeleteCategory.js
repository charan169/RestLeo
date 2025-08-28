import React, { useState } from "react";
import Category from "./Category";

function DeleteCategory() {
  const [step, setStep] = useState(1); // Step 1 = search form, Step 2 = Delete form
  const [searchName, setSearchName] = useState("");
  const [category, setCategory] = useState({
    id: "",
    name: "",
    description: "",
    image: null,            // can be a File (when user uploads) OR a base64 string (from backend)
  });

  // Search product by name
  const handleSearch = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/find_category", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: searchName }),
    });
    const data = await res.json();

    if (data.status === "success") {
      const res2 = await fetch("http://localhost:5000/api/get_category", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: searchName }),
      });

      const data1 = await res2.json();

      if (data1.status === "success") {
        const p = data1.category;

        setCategory({
          id: p.id || "",
          name: p.name || "",
          description: p.description || "",
          image: p.image || "",      // keep base64 string for preview; not sending it back as file
        });

        setStep(2);
      } else {
        alert("Category not found!");
      }
    } else {
      alert("Category not found!");
    }
  };

  // Handle input change (text/number/file)
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setCategory((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // Submit delete
  const handleSubmitDelete = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    // Append all non-file fields
    formData.append("id", category.id);
    formData.append("name", category.name);
    formData.append("description", category.description);
    // Append image ONLY if user selected a new file
    // (If product.image is a base64 string, skip sending it so backend preserves old image)
    if (category.image instanceof File) {
      formData.append("image", category.image);
    }

    const res = await fetch("http://localhost:5000/api/delete_category", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({id:category.id}),
    });

    // Read as text first to avoid JSON.parse errors if server ever returns non-JSON
    const raw = await res.text();
    let data3;
    try {
      data3 = JSON.parse(raw);
    } catch (err) {
      console.error("Non-JSON response from server:", raw);
      alert("Server returned an unexpected response. Check console.");
      return;
    }

    if (data3.status === "success") {
      alert("Category deleted successfully!");
      setStep(1);
      setSearchName("");
      setCategory({
        id: "",
        name: "",
        description: "",
        image: null,
      });
    } else {
      alert("Error deleting Category: " + (data3.message || "Unknown error"));
    }
  };

  return (
    <div className="product-dashboard-card">
      {step === 1 && (
        <form onSubmit={handleSearch} className="form">
          <h2>Find Category to Delete</h2>
          <label>
            category Name:
            <input
              type="text"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              required
            />
          </label>
          <button type="submit" className="submit-btn">
            Search
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmitDelete} className="form">
          <h2>DELETE Category</h2>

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


          {category.image && typeof category.image === "string" && (
            <div>
              <p>Current Image:</p>
              <img
                src={`data:image/jpeg;base64,${category.image}`}
                alt={category.name}
                style={{ width: "150px", marginTop: "10px" }}
              />
            </div>
          )}

          <button type="submit" className="submit-btn">
            Delete Category
          </button>
        </form>
      )}
    </div>
  );
}

export default DeleteCategory;
