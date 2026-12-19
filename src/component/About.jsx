import React from 'react'
import{useNavigate } from "react-router-dom"
export default function About() {
   const nav =useNavigate();
  return (
    <div>About
      <button onClick={()=>nav("/bj")}>About</button>
       <button onClick={()=>nav("/code")}>Products</button>
        
    </div>
  )
}