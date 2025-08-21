import React from 'react'
import { useState } from 'react'

export default function App() {
const [text,setText] =  useState("")
 async function search(){
let res= await fetch("http://localhost:3000/search", {
  method:"POST",
   headers: {
        "Content-Type": "application/json", // 👈 important
      },
  body:JSON.stringify({text})
})
let data= await res.json()
console.log(data);

alert(data.answer)
}
  return (
    <div>
      <input type="text" name="" id="" onChange={e=>setText(e.target.value)}/>
      <button onClick={search}>search</button>
    </div>
  )
}
