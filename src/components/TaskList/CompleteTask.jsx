import React from 'react'

const CompleteTask = ({completed}) => {
  return (
        <div className='h-40 w-full bg-green-400 rounded-2xl p-5 font-bold'>
            <h1>Complete Task</h1>
            <h2>{completed}</h2>
        </div>
  )
}

export default CompleteTask
