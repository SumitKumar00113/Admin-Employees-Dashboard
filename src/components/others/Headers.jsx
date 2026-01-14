import React from 'react'

const Headers = ({username}) => {
     const logOut=()=>{
localStorage.removeItem("loginUserId");
window.location.reload()
console.log("object")
    }
  return (
   <>
   <div className='flex justify-between p-10 items-start'>
<h1 className='text-3xl'>Hello, <br /><span className='text-4xl font-medium'>{username}👋</span></h1>
<button onClick={logOut}><span className='bg-red-600 py-2 px-5 rounded font-medium'>Log Out</span></button>
   </div>
   </>
  )
}

export default Headers