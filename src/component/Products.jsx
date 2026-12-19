import React from 'react'
import Component from './Component'
import ScreenImg from '../assets/image.png'
import{useNavigate}from "react-router-dom"
 
export default function Products() {
   const nav =useNavigate();
  return (
    <>
    <div style={{display:'flex',gap:'10px'}}>
      <button onClick={()=>nav("/bj")}>About</button>
       <button onClick={()=>nav("/code")}>Products</button>
    <Component image={ScreenImg} name={"code"}price={100}/>
   <Component image={ScreenImg} name={"code"}price={100}/>
   <Component image={ScreenImg} name={"code"}price={100}/>
   <Component image={ScreenImg} name={"code"}price={100}/>
   <Component image={ScreenImg} name={"code"}price={100}/>
   <Component image={ScreenImg} name={"code"}price={100}/>
    </div>
     </>
  )
}
