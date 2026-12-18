import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
const MongoDataeg = () => {
    const [name, setname] = useState({ ID: "", name: "", email: "", password: "" })
    const [search, setsearch] = useState([])
    useEffect(() => {
        axios.get("http://localhost:8000/axname")
            .then((res) => setsearch(res.data))
            .catch((err) => {
                console.log(err.message);
            })
    }, [])
    const handle = (e) => {
        setname({ ...name, [e.target.name]: e.target.value })
    }
    const dbvalue = (e) => {
        e.preventDefault()
        axios.post("http://localhost:8000/axname", name)
    }
    const handlesearch = (e) => {
        e.preventDefault()
        if (search[0].password === 123456789) {
            console.log("sucess");
        }
        else {
            console.log("not sucess");
        }


    }
    console.log(search[0]);

    return (
        <div>
            <form>
                <h1>USER 1</h1>
                ID:<input onChange={handle} name="ID" /><br />
                username <input type='text' onChange={handle} name="name" /><br />
                email <input type='email' onChange={handle} name="email" /><br />
                password <input type='password' onChange={handle} name="password" /><br />
                <button onClick={dbvalue}>Save</button><br/>
                <button onClick={handlesearch}>Check Password</button><br/>
            </form>
        </div>
    )
}

export default MongoDataeg
