import React from 'react'
import Navbar from '../components_lite/Navbar'

const Creator = () => {
  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center h-screen max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center w-full">
          {/* Text Section */}
        <h1 className="flex flex-col items-center justify-center text-4xl">This is my project</h1>
        </div>
      </div>
      
      <hr className="w-full border-gray-300 my-6" />
    </div>
  )
}

export default Creator
