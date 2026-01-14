import React, { createContext, useEffect, useState } from 'react'
import { GetLocalStorage, SetLocalStorage } from '../utils/LocalStorage';

export const AuthContext=createContext();
const AuthProvider = ({children}) => {
  const [userdata, setuserData] = useState({employees:[],admin:[]});
  useEffect(() => {
    SetLocalStorage()
    const {employees=[],admin=[]}=GetLocalStorage()||{}
    setuserData({employees,admin})
  },[])
  return (
   <AuthContext.Provider value={userdata}>
    {children}  
   </AuthContext.Provider>

  )
}

export default AuthProvider
