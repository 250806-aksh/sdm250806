import React from "react";
import Component from "./component/Component"
import {BrowserRouter,Routes,Route } from "react-router-dom"
import Home from "./component/Home";
import About from "./component/About"; 
import Products from "./component/Products";
import State from "./component/State";
import Form from "./component/Form";
function App(){
 //javascript
  return(
//design html like code
<>
<BrowserRouter>
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/bj"element={<About/>}/>
  <Route path="/code"element={<Products/>}/>
  <Route path="/state"element={<State/>}/>
   <Route path="/form"element={<Form/>}/>
</Routes>
</BrowserRouter>
</>
  )
}
export default App;