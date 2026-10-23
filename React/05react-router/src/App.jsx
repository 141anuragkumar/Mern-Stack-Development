import { useState } from 'react'
import './App.css'
import Footer from './components/Footer/footer'
import Header from './components/Header/header'
import Home from './components/Home/home'
import About from './components/About/about'
import Contact from './components/Contact/contact'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Footer/>
        <Header/>
        <Home/>
        <About/>
        <Contact/>


  </>
  )
}

export default App
