import React from 'react'

const ActiveTask = ({active}) => {
  return (
            <div className='h-40  w-full bg-blue-400 rounded-2xl p-5 font-bold'>
                <h1>Active Task</h1>
                <h2>{active}</h2>
            </div>
  )
}

export default ActiveTask
