import React from 'react'
import { useParams } from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'

const Response404 = () => {  
  return (
    <div style={{backgroundColor:"rgb(20,20,20)"}}>
       <Navbar/>
       <div className='h-180 w-full flex items-center justify-center gap-x-4'>
           <h1 className='text-9xl text-blue-500 font-extrabold'>404</h1>
           <h1 className='text-5xl text-blue-500'>Page Not Found</h1>
       </div>
       <Footer/>
    </div>
  )
}

export default Response404