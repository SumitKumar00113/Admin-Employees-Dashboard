import React, { useContext, useEffect, useState } from 'react'
import Login from './Login'
import AdminDashboard from '../Dashboard/AdminDashboard'
import EmployeeDashboard from '../Dashboard/EmployeeDashboard'
import { AuthContext } from '../../context/AuthProvider'

const LoginHandler = () => {
  const [user, setUser] = useState(null)
  const [loginUserId, setLoginUserId] = useState(null)
  const authData = useContext(AuthContext)
  // Load from localStorage on refresh
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loginUserId"))
    if (storedUser) {
      setUser(storedUser)
      setLoginUserId(storedUser)
    }
  }, [])

  const loginHandle = (email, password) => {
    if (!authData) {
      alert("user data not available")
      return
    }

    const employee = authData.employees?.find(
      e => e.email === email && e.pass === password
    )

    const admin =authData.admin?.find(e=>e.email===email && e.pass===password)

    if (employee) {
      const employeeWithRole = { ...employee, role: "employee" }
      localStorage.setItem("loginUserId", JSON.stringify(employeeWithRole))
      setUser(employeeWithRole)
      setLoginUserId(employeeWithRole)

    } else if (admin) {
      const adminWithRole = { ...admin, role: "admin" }
      localStorage.setItem("loginUserId", JSON.stringify(adminWithRole))
      setUser(adminWithRole)
      setLoginUserId(adminWithRole)

    } else {
      alert("user not found")
    }
  }
  if (!user) {
    return <Login loginHandle={loginHandle} />
  }

  return user.role === 'admin'
    ? <AdminDashboard loginUserId={loginUserId} />
    : <EmployeeDashboard loginUserId={loginUserId}/>
}

export default LoginHandler