import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios';
import Chip from '@mui/material/Chip';
function TrackProduct() {
    const [track, settrack] = useState([]);
    const [search, setsearch] = useState("")
    const [input,setinput] = useState("");
    const [show,setshow] = useState(false);
    const tracker = (e) => {
        e.preventDefault();
        setsearch(input);
        setshow(true);
    }       
    useEffect(() => {
        axios.get("http://localhost:8000/showproduct")
            .then((res) => settrack(res.data))
            .catch((err) => {
                console.log(err.message);
            })
    }, [])
    return (
        <center>
            <h1>Track Product</h1>
            <form onSubmit={tracker}>
            <input onChange={(e) => setinput(e.target.value)} />
            <button type='Submit' style={{background:"blue"}}>Tracker </button>
            </form>
            {show && search !== "" && track
                .filter((item) => item.productID.toString().includes(search))
                .map((item) => (
                    <div style={{ borderRadius: "20px", border: "2px solid black", marginLeft: "400px", marginRight: "400px",display:"" ,gap: "20px", paddingBottom: "20px", marginBottom: "20px", textAlign: "center" }}>
                        <h1>Name:{item.name}</h1>
                        <h3>ID: {item.productID}</h3>
                        <h3>Price: Rs. {item.price}</h3>
                        <h3>Status: {item.status}</h3>
                        <Chip style={
                            item.status === "confirmed" || item.status === "shipped" || item.status === "out of delivery" || item.status === "delivered"
                                ? { width: "100px", background: "green" }
                                : { width: "100px", background: "white" }
                        } />

                        <Chip style={
                            item.status === "shipped" || item.status === "out of delivery" || item.status === "delivered"
                                ? { width: "100px", background: "green" }
                                : { width: "100px", background: "white" }
                        } />
                        <Chip style={
                            item.status === "out of delivery" || item.status === "delivered"
                                ? { width: "100px", background: "green" }
                                : { width: "100px", background: "white" }
                        } />
                        <Chip style={
                            item.status === "delivered"
                                ? { width: "100px", background: "green" }
                                : { width: "100px", background: "white" }
                        } />
                    </div>
                ))}
        </center>
    )
}

export default TrackProduct
