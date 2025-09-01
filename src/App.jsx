import React from 'react'
import './index.css';
import './components/Navbar.jsx'
import Login from './Layouts/Login.jsx'; 
import {Route,RouterProvider,createBrowserRouter,createRoutesFromElements} from 'react-router-dom'
import Mainlayout from './Layouts/Mainlayout.jsx';
import Notfound from './Layouts/Notfound.jsx';
import Home from './pages/Home.jsx';
import Details from './components/Details.jsx';
import Movies from './components/Movies.jsx';

// import Home from './pages/Home.jsx';

const router=createBrowserRouter(
  createRoutesFromElements(
    <Route path='/'  element={<Mainlayout />} >
    <Route path='/home' index element={<Home />} />
    <Route path='/not' index element={<Notfound />} />
    <Route path='/Login' index element={<Login />}/>
    <Route path='/details' index element={<Details />} />
    <Route path='/movie' index element={<Movies  />}/>


    </Route>

    
  )
)



const App = () => {

  

  return (
   <>
   
   <RouterProvider router={router}/>

   <h1>hi brooo</h1>
   
   
   </>
  )
}

export default App