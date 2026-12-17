
import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'

function ShowProduct() {

    const [search, setsearch] = useState([])
    const [edit, setedit] = useState(null)

    const showdata = () => {
        axios.get("http://localhost:8000/showproduct")
            .then((res) => setsearch(res.data))
            .catch((err) => console.log(err.message))
    }

    useEffect(() => {
        showdata()
    }, [])

    const deleteproduct = (id) => {
        axios.delete(`http://localhost:8000/deleteproduct/${id}`)
            .then(() => showdata())
            .catch((err) => console.log(err.message))
    }

    const updateproduct = () => {
        axios.put(`http://localhost:8000/editproduct/${edit._id}`, edit)
            .then(() => {
                setedit(null)
                showdata()
            })
            .catch((err) => console.log(err.message))
    }
    const orderproduct = (item) => {
        alert(item.name + " Ordered Successfully")
    }

    return (
        <div>
            <center><h1>All Products</h1></center>
            <div style={{
                display: "grid",
                gridTemplateColumns: "auto auto auto",
                gridGap: "10px"
            }}>
                {search.map((item) => (
                    <div key={item._id} style={{ borderRadius: "20px", border: "2px solid black", marginLeft: "0px", marginRight: "0px", paddingBottom: "20px", marginBottom: "20px", textAlign: "center" }}>

                        <h1>Name: {item.name}</h1>
                        <h3>ID: {item.productID}</h3>
                        <h3>Price: Rs. {item.price}</h3>
                        <h3>Status: {item.status}</h3>
                        <div style={{ display: "flex", gap: "22px", justifyContent: "center" }}>
                            <button style={{ border: "2px solid black", background: "blue", height: "30px", width: "80px", color: "white" }}
                                onClick={() => setedit({ ...item })}>Edit</button>
                            <button style={{ border: "2px solid black", background: "green", height: "30px", width: "80px", color: "white" }}
                                onClick={() => orderproduct(item)}>Order</button>
                            <button style={{ border: "2px solid black", background: "red", height: "30px", width: "80px", color: "white" }}
                                onClick={() => deleteproduct(item._id)}>Delete</button>
                        </div>
                    </div>
                ))
                }
            </div>

            {
                edit && (
                    <div style={{ borderRadius: "20px", border: "3px solid black", marginLeft: "400px", marginRight: "400px", paddingBottom: "20px", marginBottom: "20px", textAlign: "center" }}>
                        <h1>Edit Product</h1>

                        <input style={{ border: "3px solid black" }} value={edit.name}
                            onChange={(e) => setedit({ ...edit, name: e.target.value })} /><br /><br />

                        <input style={{ border: "3px solid black" }} value={edit.productID}
                            onChange={(e) => setedit({ ...edit, productID: e.target.value })} /><br /><br />

                        <input style={{ border: "3px solid black" }} value={edit.price}
                            onChange={(e) => setedit({ ...edit, price: e.target.value })} /><br /><br />

                        <input style={{ border: "3px solid black" }} value={edit.status}
                            onChange={(e) => setedit({ ...edit, status: e.target.value })} /><br /><br />

                        <div style={{ display: "flex", gap: "22px", justifyContent: "center" }}>
                            <button style={{ border: "2px solid black", background: "blue", height: "30px", width: "80px", color: "white" }}
                                onClick={updateproduct}>Update</button>
                            <button style={{ border: "2px solid black", background: "red", height: "30px", width: "80px", color: "white" }}
                                onClick={() => setedit(null)}>Cancel</button>
                        </div>
                    </div>
                )
            }

        </div >
    )
}

export default ShowProduct
