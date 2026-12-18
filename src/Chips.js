import Chip from '@mui/material/Chip';
import { useEffect, useState } from 'react';
import axios from 'axios'
export default function BasicChips() {
    const [value, setvalue] = useState([])
    const [search, setsearch] = useState("")  
    function tracker(event) {
        setsearch(event.target.value);
    }
    useEffect(() => {
        axios.get("http://localhost:8000/")
            .then((res) => setvalue(res.data))
    }, [])
    const user=()=>{
        axios.post("http://localhost:8000/user",
            [{
                name:"leo",
                data:2025
            },
            {
                name:"naveen",
                data:2007
            },
            {
                name:"mani",
                data:2007
            },
            {
                name:"tamil",
                data:2006
            }]

        )
    }
    return (
        <div>
             <input onChange={tracker} /><br />
            <br />
            {value
                .filter((item) => item.orderID.toString().includes(search))
                .map((pass) => (
                    <>
                        {pass.orderID}<br/>
                        {pass.orderLoc}<br/>
                        {pass.orderStatus}<br/>
                        {pass.orderPay}<br/>
                        {pass.oredePrice}<br/>
                        {pass.orderName}<br/>
                        {pass.orderContact}<br/>
                    <Chip style={
                pass.orderID > 0 || pass.orderID === "conform" ||pass.orderID === "shipped" || pass.orderID === "out of delivery" || pass.orderID === "deliverd"
                    ? { width: "100px", background: "green" }
                    : { width: "100px", background: "white" }
            } />
            <Chip style={
                pass.orderID> 24 || pass.orderID === "shipped" || pass.orderID === "out of delivery" || pass.orderID === "deliverd"
                    ? { width: "100px", background: "green" }
                    : { width: "100px", background: "white" }
            } />
            <Chip style={
                pass.orderID > 49 || pass.orderID === "out of delivery" || pass.orderID === "deliverd"
                    ? { width: "100px", background: "green" }
                    : { width: "100px", background: "white" }
            } />
            <Chip style={
                pass.orderID > 99 || pass.orderID === "deliverd"
                    ? { width: "100px", background: "green" }
                    : { width: "100px", background: "white" }
            } />                    
                    </>
                ))}
           
            <button onClick={user}>click</button><br/><br/>
        </div>
    );
} 