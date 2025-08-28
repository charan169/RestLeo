import React, { useState } from "react";

function DeleteProduct() {
  const [step, setStep] = useState(1); // Step 1 = search form, Step 2 = Delete form
  const [searchName, setSearchName] = useState("");
  const [product, setProduct] = useState({
    id: "",
    name: "",
    category: "",
    price: "",
    description: "",
    quantity: "",
    image: null,            // can be a File (when user uploads) OR a base64 string (from backend)
  });

  // Search product by name
  const handleSearch = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/find_product", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: searchName }),
    });
    const data = await res.json();

    if (data.status === "success") {
      const res2 = await fetch("http://localhost:5000/api/get_product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: searchName }),
      });

      const data1 = await res2.json();

      if (data1.status === "success") {
        const p = data1.product;

        setProduct({
          id: p.id || "",
          name: p.name || "",
          category: p.category || "",
          price: p.price || "",
          description: p.description || "",
          quantity: p.quantity || "",
          image: p.image || "",      // keep base64 string for preview; not sending it back as file
        });

        setStep(2);
      } else {
        alert("Product not found!");
      }
    } else {
      alert("Product not found!");
    }
  };

  // Handle input change (text/number/file)
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setProduct((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // Submit delete
  const handleSubmitDelete = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    // Append all non-file fields
    formData.append("id", product.id);
    formData.append("name", product.name);
    formData.append("category", product.category);
    formData.append("price", product.price);
    formData.append("description", product.description);
    formData.append("quantity", product.quantity);

    // Append image ONLY if user selected a new file
    // (If product.image is a base64 string, skip sending it so backend preserves old image)
    if (product.image instanceof File) {
      formData.append("image", product.image);
    }

    const res = await fetch("http://localhost:5000/api/delete_product", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({id:product.id}),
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
      alert("Product deleted successfully!");
      setStep(1);
      setSearchName("");
      setProduct({
        id: "",
        name: "",
        category: "",
        price: "",
        description: "",
        quantity: "",
        image: null,
      });
    } else {
      alert("Error deleting product: " + (data3.message || "Unknown error"));
    }
  };

  return (
    <div className="product-dashboard-card">
      {step === 1 && (
        <form onSubmit={handleSearch} className="form">
          <h2>Find Product to Delete</h2>
          <label>
            Product Name:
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
          <h2>DELETE Product</h2>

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
            <input
              type="text"
              name="category"
              value={product.category}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Price:
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              required
              min="1"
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

          {product.image && typeof product.image === "string" && (
            <div>
              <p>Current Image:</p>
              <img
                src={`data:image/jpeg;base64,${product.image}`}
                alt={product.name}
                style={{ width: "150px", marginTop: "10px" }}
              />
            </div>
          )}

          <button type="submit" className="submit-btn">
            Delete Product
          </button>
        </form>
      )}
    </div>
  );
}

export default DeleteProduct;
