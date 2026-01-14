import React, { useState } from 'react'
import {useForm} from "react-hook-form"

const Login = ({loginHandle}) => {
const {register,handleSubmit,reset}=useForm();
const submitHandler=(data)=>{
  loginHandle(data.email,data.password)
   reset();
}
  return (
<>
<div className='bg-gray-800 h-[100vh] w-[100%] flex justify-center items-center'>
    <form 
    onSubmit={handleSubmit(submitHandler)}
    className='border-2 flex flex-col gap-4 h-100 w-100 p-4 rounded-2xl border-emerald-600'>
        <input
        required
        {...register("email")}
        className='border-2  rounded-2xl outline-none p-2 border-emerald-600 placeholder:text-white' type="email"placeholder='Enter Your Email'/>
        <input
        required
       {...register("password")}
        className='border-2 rounded-2xl outline-none p-2 border-emerald-600 placeholder:text-white' type="password"placeholder='Enter Your Password' />
        <button className='border-2 rounded-2xl outline-none py-2 px-4 border-emerald-600 placeholder:text-white self-center'>Login</button>
    </form>
</div>
</>
  )
}

export default Login
