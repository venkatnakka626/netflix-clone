import React from 'react'
import Navbar from '../components/Navbar'
import {Outlet} from 'react-router-dom';
const Mainlayout = () => {
  return (
    <>

    <Outlet />
    </>
  )
}

export default Mainlayout