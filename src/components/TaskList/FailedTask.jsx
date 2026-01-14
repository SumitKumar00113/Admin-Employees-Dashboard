import React from 'react'

const FailedTask = ({failed}) => {
  return (
       <div className='h-40 w-full bg-orange-400 rounded-2xl p-5 font-bold'>
        <h1>Failed Task</h1>
        <h2>{failed}</h2>
       </div>
  )
}

export default FailedTask
