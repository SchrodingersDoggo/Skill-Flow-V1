import React from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from '../components/Header'


const MainLayout = () => {
  return (
    <div className='flex flex-col min-h-screen'>
        <Header/>
        <div className='flex-1 mt-0 mb-0 p-0'>
            <Outlet/>
        </div>
    </div>
  )
}

export default MainLayout