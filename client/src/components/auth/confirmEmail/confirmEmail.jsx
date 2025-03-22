import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function ConfirmEmail() {
    const { token } = useParams();
    const [msg , setMsg] = useState("")
    
    const confirming = async () => {
        try {      
          const { data } = await axios.get(
            `${import.meta.env.VITE_Base_URL}/confirmEmail/${token}`);
            setMsg(data);
            toast.success(data);

        } catch (error) {
          console.log(error);
          if(error?.response.data.error){
            toast.error(error?.response?.data?.error);
          }else{
            toast.error(error.message);
          }
          
        }
      };

      useEffect(()=>{
        confirming();
      },[])



  return (
    <div className='h-[100vh] flex justify-center items-center'>
        <div className="box w-[40%] border-2 border-gray-300 bg-white p-7 rounded">
            <h2 className='text-center text-2xl font-semibold'>
                {msg}
            </h2>
            <div className='text-center mt-4'>
                <Link className='inline-block py-2 px-4 rounded bg-green-500 text-white ' to="/login">Login</Link>
            </div>
        </div>
    </div>
  )
}
