import React from "react";
import "./components.css";

function Dashboard() {
  return (
    <div className="page-content">
      <h1>Welcome to the Dashboard!</h1>

      <section>
        <h2>Categories</h2>
        <p>Fruits, Vegetables, Dairy, Beverages, Snacks, etc.</p>
      </section>

      <section>
        <h2>Products</h2>
        <p>Apples, Bananas, Carrots, Milk, Juice, Chips, etc.</p>
      </section>

      <section>
        <h2>Orders</h2>
        <p>Order #1001, Order #1002, Order #1003, etc.</p>
      </section>

      <section>
        <p>
          This extra content ensures the page is scrollable if the dashboard has more information. 
          Footer stays fixed at the bottom but does not overlap the content.
        </p>
      </section>
      <h1>Welcome to the Dashboard!</h1>

      
    </div>
  );
}

export default Dashboard;
