import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios';
function Dashbordproduc2() {
  const [search, setsearch] = useState([]);
  const showdata = () => {
    axios.get("http://localhost:8000/dashget")
      .then((res) => setsearch(res.data))
      .catch((err) => console.log(err.message)
      )
  }
  useEffect(() => {
    showdata();
  }, [])
  const deleteproduct = (id) => {
    axios.delete(`http://localhost:8000/dashdelete/${id}`)
      .then(() => showdata())
      .catch((err) => console.log(err.message))
  }
  return (
    <div>
    <center><h1>all products</h1></center>
    <div style={{
      display: "grid",
      gridTemplateColumns: "auto auto auto",
      gridGap: "10px"
    }}>

      {search.map((item) => (
        <div key={item._id} style={{ borderRadius: "20px", border: "2px solid black", marginLeft: "0px", marginRight: "0px", paddingBottom: "20px", marginBottom: "20px", textAlign: "center" }}>
          <h1>Name: {item.name}</h1>
          <h3>ID: {item.ID}</h3>
          <h3>Category: {item.category}</h3>
          <h3>Price: Rs. {item.price}</h3>
          <div style={{ display: "flex", gap: "22px", justifyContent: "center" }}></div>
          <button style={{ border: "2px solid black", background: "red", height: "30px", width: "80px", color: "white" }}
            onClick={() => deleteproduct(item._id)}>Delete</button>

        </div>
      ))
      }
    </div>
    </div>
  )


}

export default Dashbordproduc2
