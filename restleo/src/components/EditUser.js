import React, { useState } from "react";

function EditUser() {
  const [step, setStep] = useState(1);

  const [searchData, setSearchData] = useState({
    contact_number: "",
    owner_name: "",
  });

  const [user, setUser] = useState({
    id: "",
    business_name: "",
    business_type: "",
    address: "",
    area_locality: "",
    pincode: "",
    owner_name: "",
    contact_number: "",
    aadhar_number: "",
    email: "",
    image1: null,
    image2: null,
  });

  // 🔎 Handle Search Input Change
  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 🔎 Search User
  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/find_user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(searchData),
      });

      const data = await res.json();

      if (!data || data.status !== "success" || !data.user) {
        alert("User not found");
        return;
      }

      const u = data.user;

      setUser({
        id: u.id || "",
        business_name: u.business_name || "",
        business_type: u.business_type || "",
        address: u.address || "",
        area_locality: u.area_locality || "",
        pincode: u.pincode || "",
        owner_name: u.owner_name || "",
        contact_number: u.contact_number || "",
        aadhar_number: u.aadhar_number || "",
        email: u.email || "",
        image1: u.image1 || null,   // base64 string
        image2: u.image2 || null,   // base64 string
      });

      setStep(2);
    } catch (error) {
      console.error("Search Error:", error);
      alert("Server connection failed");
    }
  };

  // ✏️ Handle Edit Change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // 💾 Update User
  const handleSubmitEdit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      // Append normal fields
      Object.keys(user).forEach((key) => {
        if (key !== "image1" && key !== "image2") {
          formData.append(key, user[key]);
        }
      });

      // Append image only if new file selected
      if (user.image1 instanceof File) {
        formData.append("image1", user.image1);
      }

      if (user.image2 instanceof File) {
        formData.append("image2", user.image2);
      }

      const res = await fetch("http://localhost:5000/api/update_user", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.status === "success") {
        alert("User updated successfully!");

        setStep(1);
        setSearchData({ contact_number: "", owner_name: "" });

        setUser({
          id: "",
          business_name: "",
          business_type: "",
          address: "",
          area_locality: "",
          pincode: "",
          owner_name: "",
          contact_number: "",
          aadhar_number: "",
          email: "",
          image1: null,
          image2: null,
        });
      } else {
        alert(data.message || "Error updating user");
      }
    } catch (error) {
      console.error("Update Error:", error);
      alert("Server error while updating");
    }
  };

  return (
    <div className="product-dashboard-card">
      {step === 1 && (
        <form onSubmit={handleSearch} className="form">
          <h2>Find User to Edit</h2>
          <label>
            Owner Name:
            <input
              type="text"
              name="owner_name"
              value={searchData.owner_name}
              onChange={handleSearchChange}
              required
            />
          </label>


          <label>
            Contact Number:
            <input
              type="text"
              name="contact_number"
              value={searchData.contact_number}
              onChange={handleSearchChange}
              required
            />
          </label>

          
          <button type="submit" className="submit-btn">
            Search
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmitEdit} className="form">
          <h2>Edit User</h2>

          {/* ✅ SHOW EXISTING IMAGES */}

          

          

          <label>
            Business Name:
            <input
              type="text"
              name="business_name"
              value={user.business_name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Business Type:
            <input
              type="text"
              name="business_type"
              value={user.business_type}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Address:
            <textarea
              name="address"
              value={user.address}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Area / Locality:
            <input
              type="text"
              name="area_locality"
              value={user.area_locality}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Pincode:
            <input
              type="text"
              name="pincode"
              value={user.pincode}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Contact Number:
            <input
              type="text"
              name="contact_number"
              value={user.contact_number}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Owner Name:
            <input
              type="text"
              name="owner_name"
              value={user.owner_name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Aadhar Number:
            <input
              type="text"
              name="aadhar_number"
              value={user.aadhar_number}
              onChange={handleChange}
            />
          </label>

          <label>
            Email:
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              required
            />
          </label>
          {user.image1 && typeof user.image1 === "string" && (
            <div>
              <p>Current Image 1:</p>
              <img
                src={`data:image/jpeg;base64,${user.image1}`}
                alt="Image1"
                style={{ width: "150px", marginTop: "10px" }}
              />
            </div>
          )}
          <label>
            Upload Image 1:
            <input
              type="file"
              name="image1"
              accept=".jpg,.jpeg,.png"
              onChange={handleChange}
            />
          </label>

          {user.image2 && typeof user.image2 === "string" && (
            <div>
              <p>Current Image 2:</p>
              <img
                src={`data:image/jpeg;base64,${user.image2}`}
                alt="Image2"
                style={{ width: "150px", marginTop: "10px" }}
              />
            </div>
          )}

          <label>
            Upload Image 2:
            <input
              type="file"
              name="image2"
              accept=".jpg,.jpeg,.png"
              onChange={handleChange}
            />
          </label>

          <button type="submit" className="submit-btn">
            Update User
          </button>
        </form>
      )}
    </div>
  );
}

export default EditUser;