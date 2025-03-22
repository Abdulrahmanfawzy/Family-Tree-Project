import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar/Navbar';

export default function Layout() {
  const {pathname} = useLocation();

  const hidden_Navbar_footer = ["/signup","/Signup" , "/login" , "/resetPass" , "/forgetpassword" , "/confirmEmail/:token" , "/resetPass/:token"]
  
  return (
    <>
      {!hidden_Navbar_footer.includes(pathname) && <Navbar />}
      {<Outlet />}
    </>
  )
}
