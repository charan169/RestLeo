import React, { useState } from "react";
import "./components.css"; // using your same CSS

function Register({ onClose }) {
  const [formData, setFormData] = useState({
    business_name: "",
    business_type: "",
    address: "",
    area_locality: "",
    pincode: "",
    owner_name: "",
    contact_number: "",
    email: "",          
    aadhar_number: ""
  });
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [emailError, setEmailError] = useState(""); // error message for email

  const handleChange = (e) => {
    const { name, value } = e.target;

    // If email is being typed → validate
    if (name === "email") {
      validateEmail(value);
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // ✅ Email validation function
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // simple regex
    if (!regex.test(email)) {
      setEmailError("Please enter a valid email address");
    } else {
      setEmailError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userData=new FormData();
     userData.append('contact_number',formData.contact_number);
    userData.append('owner_name',formData.owner_name);
   
    try {
      
      const find_user = await fetch('http://localhost:5000/api/find_user', {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    contact_number: formData.contact_number,
    owner_name: formData.owner_name
  })
});
      const user_data=await find_user.json();
      if(user_data.status=="success"){
        alert('User Already Exists with name and phone number');
        return;
      }
         if (emailError || !formData.email) {
      alert("Please provide a valid email before submitting.");
      return;
    }

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });
    if (image1) data.append("image1", image1);
    if (image2) data.append("image2", image2);

    try {
      const res = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        body: data,
      });

      if (!res.ok) throw new Error("Failed to register");

      const result = await res.json();
      alert(`Business registered with ID: ${result.id}`);

      // Reset form
      setFormData({
        business_name: "",
        business_type: "",
        address: "",
        area_locality: "",
        pincode: "",
        owner_name: "",
        contact_number: "",
        email: "",
        aadhar_number: "",
      });
      setImage1(null);
      setImage2(null);
      onClose();
    } catch (err) {
      console.error(err);
      console.log(err);
       if (err.status==='duplicate')
        alert('user already exists with name and phone number');
      else{
        alert(err.status)
        alert("Registration failed. Try again.");
        alert(err);
      }
      
    }

    }
    catch(err)
    {
      if (err.status==='duplicate')
        alert('user already exists');
      else
        alert(err);
    }
    // Final validation check before submitting
   
  };

  return (
    <div className="modal">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Business Registration</h2>

        <input
          type="text"
          name="business_name"
          placeholder="Business Name"
          value={formData.business_name}
          onChange={handleChange}
          required
        />

        <select
          name="business_type"
          value={formData.business_type}
          onChange={handleChange}
          required
        >
          <option value="">Select Business Type</option>
          <option value="Restaurant">Restaurant</option>
          <option value="Caterer">Caterer</option>
          <option value="Fast Food">Fast Food</option>
          <option value="Mess">Mess</option>
          <option value="Hostel">Hostel</option>
        </select>

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="area_locality"
          placeholder="Area / Locality"
          value={formData.area_locality}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="pincode"
          placeholder="Pincode"
          value={formData.pincode}
          onChange={handleChange}
          required
        />

        <label>Shop Image 1</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage1(e.target.files[0])}
          required
        />

        <label>Shop Image 2</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage2(e.target.files[0])}
          required
        />

        <input
          type="text"
          name="owner_name"
          placeholder="Owner Name"
          value={formData.owner_name}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="contact_number"
          placeholder="Contact Number"
          value={formData.contact_number}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {emailError && <p style={{ color: "red", fontSize: "0.9rem" }}>{emailError}</p>}

        <input
          type="text"
          name="aadhar_number"
          placeholder="Aadhar Number (Optional)"
          value={formData.aadhar_number}
          onChange={handleChange}
        />

        <button type="submit">Register</button>
        <br />
        <button type="button" onClick={onClose}>Close</button>
      </form>
    </div>
  );
}

export default Register;
