import React, { useState } from "react";

function DeleteUser() {
  const [username, setUsername] = useState("");

  const deleteUser = async (e) => {
    e.preventDefault();

    // Confirmation popup before deleting
    const confirmDelete = window.confirm(
      `Are you sure you want to delete user "${username}"?`
    );
    if (!confirmDelete) return;

    try {
      // Make sure to use your backend URL with port
      const res = await fetch("http://localhost:5000/api/delete_user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: username }),
      });

      // Check if response is OK
      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();

      if (data.status === "failed") alert("User not found");
      else if (data.status === "success") {
        alert("User Deleted Successfully");
        setUsername(""); // clear input
      } else {
        alert("Unexpected response from server");
        console.log(data);
      }
    } catch (err) {
      console.error("DeleteUser Error:", err);
      alert("Something went wrong: " + err.message);
    }
  };

  return (
    <div className="product-dashboard-card">
      <form onSubmit={deleteUser} className="form">
        <h2>Enter user to Delete</h2>
        <label>
          Owner Name:
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        <button type="submit" className="submit-btn">
          Delete
        </button>
      </form>
    </div>
  );
}

export default DeleteUser;
