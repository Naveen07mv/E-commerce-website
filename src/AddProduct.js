import React from 'react'
import { useState } from 'react';
// import { useEffect } from 'react';
import axios from 'axios'
function AddProduct() {
    const [product, setProduct] = useState({ productID: "", name: "", price: "", status: "" });
    const handle = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value })
    }
    const dbvalue = (e) => {
        e.preventDefault()
        axios.post("http://localhost:8000/addproduct", product)
    }
    return (
        <center style={{borderRadius:"25px", border: "3px solid black", marginLeft: "400px", marginRight: "400px", gap:"20px" ,paddingBottom: "20px",marginTop: "20px",textAlign:"center"}}>
            <h1>ADD PRODUCT</h1>
            ProductID:<input  style={{borderRadius:"10px", border: "2px solid black"}} onChange={handle} name="productID" /><br /><br />
            Name:<input style={{borderRadius:"10px", border: "2px solid black"}} onChange={handle}  name="name" /><br /><br />
            Price:<input style={{borderRadius:"10px", border: "2px solid black"}} onChange={handle}  name="price" /><br /><br />
            Status<input style={{borderRadius:"10px", border: "2px solid black"}} onChange={handle}  name="status" /><br/><br />
            <button style={{color:"white",background:"Purple", border: "2px solid black"}} onClick={dbvalue}><i class="fa-notdog fa-solid fa-plus"></i> Add product</button>

        </center>
    )
}

export default AddProduct
