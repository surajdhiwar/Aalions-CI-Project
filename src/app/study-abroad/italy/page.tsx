"use client"
import React, { useState } from 'react'
import Italy from '~/app/_components/study-abroad/italy/italy'
import Navigation from '../../_components/navigation1'
import Footer from '../../_components/footer1'
const page = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <div>
        <Navigation/>
        <Italy/>
        <Footer/>
        
    </div>
  )
}

export default page