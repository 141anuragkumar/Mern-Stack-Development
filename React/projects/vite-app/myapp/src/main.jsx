import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { Children } from 'react'

ReactDOM.createRoot(document.getElementById('root')).render
(
    <React.StrictMode>
         <App />
     </React.StrictMode>
)

// function welcome(){
//     return <h1> hello, welcome </h1>
// }