import React from 'react'
import { Outlet } from 'react-router'
import Navbar from './Navbar'

const MainHeader = () => {
  return (
    <div>
        <Outlet/>
        <Navbar/>
    </div>
  )
}

export default MainHeader