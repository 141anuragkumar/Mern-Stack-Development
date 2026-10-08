import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/Card'

function App(props){
  let myObj = {
        username: "Anurag",
        age: 20
    }
    let newArray =[1,2,3]

  
  return (

  <>
    
    <h1 className='bg-green-600 rounded-xl text-black p-4 mb-4'>tailwind test</h1>

    <Card username="Anurag kumar" btnText="Click me" />
    < Card username="Hello Anurag"/>
    </>
  )
} 

export default App
