import React from "react";
import { StrictMode } from 'react'
import Layout from "./Layout.jsx";
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import ReactDOM from "react-dom/client";
import Home from './components/Home/home.jsx'
import About from './components/About/about.jsx'
import Contact from "./components/Contact/contact.jsx";
import User from "./components/User/user.jsx";
import Github from "./components/Github/github.jsx";
// import Github, {githubInfoLoader} from './components/Gitub/github.jsx'

// create router
const router = createBrowserRouter([
  {
    path: '/', //slash is top level element
    element:<Layout/>,
    children:[//to showing the pages
      {
        path:"",
        element:<Home/>
      },
      {
        path:"About",
        element:<About/>
      },
      {
        path:"Contact",
        element:<Contact/>
      },
      {
        path:"Github",
        element:<Github/>
      },
      {
        path:"User/:userId",
        element:<User/>
      },
      // {
      //   loader={githubInfoLoader},
      //   path="github",
      //   element={<Github/>}
      // }
    ]
    

  }
])
// second method ⬇️ of ⬆️

// const router = createBrowserRouter(
//   createRoutesFromElements(
//     <Route path='/' element={<Layout/>}>
//     <Route path='' element={<Home/>}/>
//     <Route path='about' element={<About/>}/>
//     <Route path='contact' element={<Contact/>}/>
//     </Route>
//   )
// )

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   <RouterProvider router={router}/>
  </React.StrictMode>,
)
