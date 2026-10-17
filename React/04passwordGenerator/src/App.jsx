import { useState, useCallback, useEffect,useRef } from 'react'
import './App.css'
function App() {

  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed,setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  // ref hook 
  const passwordRef = useRef(null)
  
  //random password generator
  const passwordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" //take A to z capital and small letter to generate

    if (numberAllowed) str += "0123456789" //addnumber
    if (charAllowed) str += "!@#$%^&*_-+=" //add Special char

    for (let i=1;i<=length;i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }//to generate random indexing not value, here
    setPassword(pass)

  },[length, numberAllowed, charAllowed,setPassword]) //remove password here, if we set password then it goes infinit loop - and setPassword used fro optimisation
  
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])
  
  useEffect(() => {passwordGenerator();},[length,numberAllowed, charAllowed, passwordGenerator])

  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-zinc-700 bg-gray-800'>
      <h1 className='text-white text-center my-3'>Password generator</h1>
      <div className=' bg-blue-50 flex shadow rounded-lg overflow-hidden md-4'> 
        <input 
            type="text"
            value={password}
            className='outline-none w-full py-1 px-3'
            placeholder='Password'
            readOnly
            ref={passwordRef}
         />
         <button
         onClick={copyPasswordToClipboard}
         className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>Click</button>
         
        </div>

        <div className='flex text-sm gap-x-2 py-3'>
          <div className=' text-blue-50 flex items-center gap-x-2'>
            <input 
                type="range"
                min={6}
                max={100}
                value={length}
                  className='curce-pointer'
                  onChange={(e) => {setLength(e.target.value)}} //to change real time event
                />
                <label>Length : {length}</label>
          </div>
          <div className=' text-blue-50 flex items-center gap-x-1'>
          <input 
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
              />
                <label htmlFor="numberInput">Numbers</label>
          
          </div>
          <div className=' text-blue-50 flex items-center gap-x-1'>
          <input 
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
              />
                <label htmlFor="characterInput">Characters</label>
          
          </div>
        </div>

        </div>
    </>
  )
}

export default App
