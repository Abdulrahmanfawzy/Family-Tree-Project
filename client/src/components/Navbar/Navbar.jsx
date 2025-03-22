import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-5 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-green-600">Family Tree</h1>
      <div>
        <Link to='/profile/account'>
          <img className='rounded-full w-10 h-10 object-cover object-top' src="https://res.cloudinary.com/dgdehviy0/image/upload/v1741809014/familyTree/dgrjbgtuxycwyipudaxz.jpg" alt="" />
        </Link>

        {/* <Link to="/login" className="text-lg font-semibold px-4 text-gray-700 hover:text-green-600">Login</Link>
        <Link to="/signup" className="ml-4 px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Sign Up</Link> */}
      </div>
    </nav>
  )
}
