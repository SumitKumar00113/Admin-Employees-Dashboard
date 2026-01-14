import React from 'react'
import Headers from '../others/Headers'
import TaskManageNumber from '../others/TaskManageNumber'
import TaskList from '../TaskList/TaskList'
import AdminDashboard from './AdminDashboard'

const EmployeeDashboard = ({loginUserId}) => {
  return (
    <div>
      <Headers username={loginUserId.username}/>
     <TaskManageNumber loginUserId={loginUserId}/>
     <TaskList taskDetails={loginUserId}/>
     
    </div>
  )
}

export default EmployeeDashboard
