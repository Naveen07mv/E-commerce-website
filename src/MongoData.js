import React from 'react'
import { useState } from 'react'
import axios from 'axios'
function MongoData() {
    const[name,setname]=useState('')
    const addItem=()=>{
        axios.post("http://localhost:8000/list",{name})
    }
  return (
    <div>
      <input onChange={(e)=>{setname(e.target.value)}} />
      <br/>
      {name}<br/>
      <button onClick={addItem}>click</button>
    </div>
  )
}

export default MongoData
