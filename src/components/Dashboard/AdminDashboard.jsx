import React, { useContext } from 'react'
import CreateTask from '../TaskList/CreateTask'
import Headers from '../others/Headers'
import { AuthContext } from '../../context/AuthProvider'



const AdminDashboard = ({loginUserId}) => {
  const authData=useContext(AuthContext)
  console.log(authData)
  return (
    <div>
        <Headers username={loginUserId.username}/>
      <CreateTask  data={authData} />
    </div>
  )
}

export default AdminDashboard
