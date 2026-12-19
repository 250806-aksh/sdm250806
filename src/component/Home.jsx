import React from 'react'
import{useNavigate } from "react-router-dom"

export default function Home() {
  const nav =useNavigate();
  return (
    <div>this is my code
      <button onClick={()=>nav("/bj")}>About</button>
       <button onClick={()=>nav("/code")}>Products</button>
        <button onClick={()=>nav("/state")}>State</button>
         <button onClick={()=>nav("/form")}>Form</button>
    </div>
  )
}
