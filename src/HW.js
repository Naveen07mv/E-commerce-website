import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react';
function HW() {
  const [count, setcount] = useState(1);
  useEffect(()=>{
    console.log("connected")
  },[count] )
  return (
    <>
      
      <center><h1>count={count}</h1>
      <button onClick={() => { setcount(count + 1) }}>ADD</button><br />
      <button onClick={() => { setcount(count - 1) }}>SUB</button></center>
    </>
  )
}
export default HW
