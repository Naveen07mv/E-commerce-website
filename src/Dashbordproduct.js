
import React, { useState, useEffect } from 'react'
import axios from 'axios'
function Dashbordproduct() {
    const [product, setProduct] = useState({ ID: "", category: "", price: "", name: "" })
    const [search, setsearch] = useState([])
    const [edit, setedit] = useState(null)

    const handle = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value })
    }

    const showdata = () => {
        axios.get("http://localhost:8000/dashget")
            .then((res) => setsearch(res.data))
            .catch((err) => console.log(err.message))
    }

    useEffect(() => {
        showdata()
    }, [])

    const dbvalue1 = (e) => {
        e.preventDefault()

        axios.post("http://localhost:8000/dashpost", product)
            .then(() => {
                setProduct({ ID: "", category: "", price: "", name: "" })
                showdata()
            })
            .catch((err) => console.log(err.message))
    }

const updateproduct = (e) => {
    e.preventDefault()

    axios.put(`http://localhost:8000/dashput/${edit._id}`, edit)
        .then((res) => {
            setedit(null)
            showdata()
        })
        .catch((err) => console.log(err.response?.data || err.message))
}

    return (
        <div>

            <div style={{ borderRadius: "25px", border: "3px solid black", marginLeft: "400px", marginRight: "400px", paddingBottom: "20px", marginTop: "20px", textAlign: "center" }}>

                <h1>Add Product</h1>

                ID: <input placeholder="ID" name="ID" value={product.ID} onChange={handle} /><br />
                Category: <input placeholder="Category" name="category" value={product.category} onChange={handle} /><br />
                Price: <input placeholder="Price" name="price" value={product.price} onChange={handle} /><br />
                Name: <input placeholder="Name" name="name" value={product.name} onChange={handle} /><br />

                <button onClick={dbvalue1}>POST</button>

            </div>

            {search.map((item) => {
                return (
                    <div key={item._id} style={{ borderRadius: "20px", border: "2px solid black", marginBottom: "20px", paddingBottom: "20px", textAlign: "center" }}>

                        <h3>ID: {item.ID}</h3>

                        <button style={{ background: "blue", color: "white", height: "30px", width: "80px" }}
                            onClick={() => setedit({ ...item })}>Edit</button>

                    </div>
                )
            })}

            {
                edit && (
                    <div style={{ borderRadius: "20px", border: "3px solid black", marginLeft: "400px", marginRight: "400px", paddingBottom: "20px", marginBottom: "20px", textAlign: "center" }}>

                        <h1>Edit Product</h1>

                        Name: <input value={edit.name} onChange={(e) => setedit({ ...edit, name: e.target.value })} /><br /><br />

                        ID: <input value={edit.ID} onChange={(e) => setedit({ ...edit, ID: e.target.value })} /><br /><br />

                        Price: <input value={edit.price} onChange={(e) => setedit({ ...edit, price: e.target.value })} /><br /><br />

                        Category: <input value={edit.category} onChange={(e) => setedit({ ...edit, category: e.target.value })} /><br /><br />

                        <button style={{ background: "blue", color: "white", height: "30px", width: "80px" }}
                            onClick={updateproduct}>Update</button>

                        <button style={{ background: "red", color: "white", height: "30px", width: "80px", marginLeft: "20px" }}
                            onClick={() => setedit(null)}>Cancel</button>

                    </div>
                )
            }

        </div>
    )
}

export default Dashbordproduct
