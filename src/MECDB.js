import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import './MECDB.css'
const MECDB = () => {
    const [name, setname] = useState({ name: "", email: "", phone: "", city: "", state: "", country: "" })
    const handle = (e) => {
        setname({ ...name, [e.target.name]: e.target.value })
    }
    const dbvalue = () => {
        axios.post("http://localhost:8000/mecdata", name)
    }
    return (
        <div>
            <h1>Online Admission Enquiry - 2026</h1>
            <div className='formcontainerdb'>
                <div className='formlabeldb'>
                    Name:<br/>
                    Email:<br/>
                    Phone:<br/>
                    City:<br/>
                    State:<br/>
                    Country:
                </div>
                <div className='forminputdb'>
                    <form>
                        <input type="text" placeholder="Name" name="name" onChange={handle} /><br />
                        <input type="email" placeholder="Email" name="email" onChange={handle} /><br />
                        <input type="tel" placeholder="Phone" name="phone" onChange={handle} /><br />
                        <select name="city" onChange={handle}>
                            <option value="">Select City</option>
                            <option value="Salem">Salem</option>
                            <option value="Chennai">Chennai</option>
                            <option value="Madurai">Madurai</option>
                            <option value="Coimbatore">Coimbatore</option>
                        </select><br />
                        <select name="state" onChange={handle}>
                            <option value="">Select State</option>
                            <option value="Tamil Nadu">Tamil Nadu</option>
                            <option value="Andhra Pradesh">Andhra Pradesh</option>
                            <option value="Karnataka">Karnataka</option>
                            <option value="Kerala">Kerala</option>
                        </select><br />
                        <select name="country" onChange={handle}>
                            <option value="">Select Country</option>
                            <option value="India">India</option>
                            <option value="USA">USA</option>
                            <option value="UK">UK</option>
                        </select><br />
                        <button onClick={dbvalue}>Submit</button>
                    </form></div>
            </div>
        </div>
    )
}

export default MECDB
