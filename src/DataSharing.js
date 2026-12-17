import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
const DataSharing = () => {
  const [storage, setstorage] = useState({
    name: sessionStorage.getItem("name") || "",
    price: sessionStorage.getItem("price") || "",
    id: sessionStorage.getItem("id") || "",
    status: sessionStorage.getItem("status") || ""
  })

  const handle = (e) => {
    setstorage({ ...storage, [e.target.name]: e.target.value })
    sessionStorage.setItem(e.target.name, e.target.value)
  }
  // const dbvalue = (e) => {
  //   e.preventDefault()
  //   axios.post("http://localhost:8000/saveproduct", storage)
  // }

  // const dbvalue = (e) => {
  //   e.preventDefault()
  //   axios.put(`http://localhost:8000/saveproduct/${storage.id}`, storage)
  // }

   const dbvalue = (e) => {
    e.preventDefault()
    axios.delete(`http://localhost:8000/saveproduct/${storage.id}`, storage)
  }


useEffect(() => {
    axios.get("http://localhost:8000/saveproduct")
      .then((res) => console.log(res.data))
}, [])

  return (
    <div>
      <form onSubmit={dbvalue}>
        name=<input name="name" onChange={handle} value={storage.name} /><br />
        price=<input name="price" onChange={handle} value={storage.price} /><br />
        id=<input name="id" onChange={handle} value={storage.id} /><br />
        status=<input name="status" onChange={handle} value={storage.status} /><br />
        <button type='Submit'>save</button>

        {/* {storage.map(()=>{
          return(
            <>
            </>
          )
        })} */}
      </form>
    </div>
  )
}
export default DataSharing



