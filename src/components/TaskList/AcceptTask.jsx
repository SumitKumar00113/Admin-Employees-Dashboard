import React from 'react'

const AcceptTask = ({accepted}) => {
  
  return (
   <div className='h-40 w-full  bg-amber-400 rounded-2xl p-5 font-bold'>
    <h1>Accept Task</h1>
    <h2>{accepted}</h2>
   </div>
  )
}

export default AcceptTask