import React, { useState, useEffect } from 'react';
import "./components.css";

function UserList() {
  const [list, setlist] = useState([]);

  useEffect(() => {
    async function fetchUserList() {
      try {
        const res = await fetch('http://localhost:5000/api/get_user_list');
        const data = await res.json();

        if (data.status === 'success') {
          setlist(data.result);
          console.log(data);
        } else {
          console.error("Failed to fetch products:", data);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    }

    fetchUserList();
  }, []); // empty dependency = run once on mount

  return (
  <main className="custom-dashboard-content">
       
    <table>
      <thead>
        <tr>
          <th>Owner Name</th>
          <th>Contact Number</th>
          <th>Business name</th>
        </tr>
      </thead>

      <tbody>
        {list.map((item, index) => (
          <tr className="dashboard-card" key={index}>
            {/*item.image && (
              <img
                src={`data:image/jpeg;base64,${item.image}`}
                alt={item.name}
                className='card-image'
              />
            )*/}
            <td>{item.owner_name}</td>
            <td>{item.contact_number}</td>
            <td>{item.business_name}</td>
          </tr>
        ))}
      </tbody>
    </table>

  </main>
);


}

export default UserList;
