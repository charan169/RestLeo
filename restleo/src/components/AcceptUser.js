import React,{useEffect, useState} from "react";
import "./components.css";
function AcceptUser(){
    const [unacceptedUser,setunaccepteduser]=useState([]);
    useEffect(()=>{
        async function fetchdetails(){
            try{
                const response=await fetch('http://localhost:5000/api/accept_user');
            const data =await response.json();
            if(data.message=='success'){
                setunaccepteduser(data.result);
                console.log('acccccc=',data.result);
            }
            else
                console.error('error fetching details')
            }
            catch(err){
                console.log(err);
            }
        }
        fetchdetails();
    },[]);

    const handleAccept=(item)=>{
        alert('acceepted',item.owner_name);
    }
    return (
  <main className="custom-dashboard-content">
    <table>
      <thead>
        <tr>
          <th>Owner Name</th>
          <th>Contact Number</th>
          <th>Business name</th>
          <th>Business type</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
  {unacceptedUser.map((item, index) => (
    <tr className="dashboard-card" key={index}>
      <td>{item.owner_name}</td>
      <td>{item.contact_number}</td>
      <td>{item.business_name}</td>
      <td>{item.business_type}</td>
      <td>
        <div className='action-buttons'>
        <button
          className="accept-btn"
          onClick={() => handleAccept(item)}
        >
          Accept
        </button>
        <button
          className="reject-btn"
          onClick={() => handleAccept(item)}
        >
          Reject
        </button>
        </div>
      </td>
    </tr>
  ))}
</tbody>
    </table>

  </main>
);


}
export default AcceptUser;
