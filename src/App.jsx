import React, { useEffect } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import { GetLocalStorage, SetLocalStorage } from './utils/LocalStorage'
import LoginHandler from './components/Auth/LoginHandler'

const App = () => {
  useEffect(() => {
    SetLocalStorage()
  GetLocalStorage()
  },)
  return (
   <>
   <LoginHandler/>
   </>
  )
}

export default App
