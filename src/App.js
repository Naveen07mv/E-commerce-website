import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import HW from './HW'
import Parent from './Parent'
import Chips from './Chips'
import Orderpage from './Orderpage'
import MongoData from './MongoData'
import MongoDataeg from './MongoDataeg'
import MECDB from './MECDB'
import DataSharing from './DataSharing'
import AddProduct from './AddProduct'
import ShowProduct from './ShowProduct'
import TrackProduct from './TrackProduct';
const App = () => {
  return (
    <div>
      {/* <HW/>                                        */}
      {/* <Parent/> */}
      {/* <Chips/> */}
      {/* <Orderpage/> */}
      {/* <MongoData/> */}
      {/* <MongoDataeg/> */}
      {/* <MECDB/> */}
      {/* <DataSharing/> */}
      <div style={{ border: "2px solid black", marginLeft: "1px", marginRight: "1px", display: "flex", gap: "150px",  }}>
        <h1 style={{color:"red",fontSize:"30px  "}}>E commerce website</h1>
        <h2><Link style={{color:"blue"}} to="/">Add Product </Link></h2>
        <h2><Link style={{color:"blue"}} to="/show">Show Product</Link></h2>
        <h2><Link style={{color:"blue"}} to="/track">Track Product</Link></h2>
        
      </div>
      <Routes>
        <Route path="/" element={<AddProduct />} />
        <Route path="/show" element={<ShowProduct />} />
        <Route path="/track" element={<TrackProduct/>}/>
      </Routes>
    </div>
  )
}
export default App
