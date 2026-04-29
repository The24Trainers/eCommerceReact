import React, { useState } from 'react'

function UseState() {

   const [name , setName] = useState("Farhan")

   function ChangeName() {
        setName("VALUE CHANGED")
}


  return (
    <div>
        <h1>{name}</h1>

        <button onClick={ChangeName} >CHANGE</button>

    </div>
  )
}

export default UseState