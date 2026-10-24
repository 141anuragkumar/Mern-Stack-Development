// import Hello from "./hello"
import { useState } from "react";

import Anurag from "./anurag"


function App(){
  
let[counter, setCounter] = useState(0) //(useState)it can change every value at a time

// value addition
  const addValue = () =>{
    
    // counter = counter + 1;
    // setCounter(counter + 1)
    // console.log("Clicked ", counter)

    // but if you should print +4 then
    setCounter(prevCounter => prevCounter +1)
    setCounter(prevCounter => prevCounter +1)
    setCounter(prevCounter => prevCounter +1)
    setCounter(prevCounter => prevCounter +1)
}
// value deletion

const removeValue = () => {
  setCounter(counter - 1)
}

  return(
    <>
    <h1>Hello doston</h1>
    <h2>Kaise ho aap sabhi</h2>

    {/* buttons */}
    <button
     onClick={addValue}>Add friends {counter}</button>
    <br />
    <button onClick={removeValue}>Remove friends {counter} </button>
    <p>Total value : {counter}</p>
    </>
  )
}

export default App