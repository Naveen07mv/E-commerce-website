import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Box from '@mui/material/Box';
function Orderpage() {
    const [order, setorder] = useState([])
    const [search, setsearch] = useState("");
    useEffect(() => {
        axios.get("http://localhost:8000/")
            .then((res) => {
                setorder(res.data);

            })
    }, [])
    // const posting = () => {
    //     axios.post("http://localhost:8000/contact",
    //         {
    //             "name": "naveen",
    //             "dept": "IT"
    //         }
    //     )
    // }
    const filtervalue = order.filter((item) => item.orderID.toString().includes(search))
    return (
        <center>

            <>Tracker</><input onChange={(e) => { setsearch(e.target.value) }} />

            {/* <button onClick={posting}>click</button> */}
            {/* {search} */}
           { search !== "" ? 
                
                filtervalue.map((i) => {
                    return (
                        <>

                            <h1>Order ID: {i.orderID}</h1>
                            {/* <p>Location: {i.orderLoc}</p> */}
                            {/* <p>Payment: {i.orderPay}</p> */}
                            {/* <p>Price: ₹{i.orderPrice}</p> */}
                            <h4>Name: {i.orderName}</h4>
                            {/* <p>Contact: {i.orderContact}</p> */}
                            {/* <p>Order Date: {i.order_date}</p> */}
                            {/* <p>Order Time: {i.order_time}</p> */}
                            {/* <p>Shipped Date: </p> */}
                            {/* <p>Shipped Time: {i.Shipped_time}</p> */}
                            {/* <p>Delivered Date: {i.dilivered_date}</p> */}
                            {/* <p>Delivered Time: {i.dilivered_time}</p> */}
                            {/* <p>Shipment Loc: {i.shippment_loc}</p> */}
                            {/* <p>Transition Loc: {i.transistion_loc}</p> */}
                            {/* <p>Transition Date: {i.transistion_date}</p> */}
                            {/* <p>Transition Time: {i.transistion_time}</p> */}
                            <h4>Product: {i.order_product}</h4>
                            <img src={i.product_image} alt={i.order_product} width="400" />
                            <p>Status: {i.orderStatus}</p>
                            <Box sx={{ width: { xs: '100%', sm: '80%', md: '60%' }, margin: 'auto' }}>
                            <Stepper activeStep={1}>
                                <Step>
                                    <StepLabel>
                                        Ordered
                                        <br />
                                        <small>{i.order_time}</small><br/>
                                        <small>{i.shipped_date}</small>
                                    </StepLabel>
                                </Step>
                                <Step>
                                    <StepLabel>
                                        Shipped
                                        <br />
                                        <small>{i.Shipped_time}</small>
                                    </StepLabel>
                                </Step>
                                <Step>
                                    <StepLabel>
                                        Transit
                                        <br />
                                        <small>{i.transistion_time}</small>
                                    </StepLabel>
                                </Step>
                                <Step>
                                    <StepLabel>
                                        Delivered
                                        <br />
                                        <small>{i.dilivered_time}</small>
                                    </StepLabel>
                                </Step>
                            </Stepper>
                            </Box>

                        </>)
                }) :" "}

        </center>
    )
}

export default Orderpage
