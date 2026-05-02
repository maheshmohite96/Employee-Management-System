import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    localStorage.clear()

  const [userData, setUserData] = useState(null)

  useEffect(() => {
    setLocalStorage()
    // make sure default data exists in localStorage
    setLocalStorage()
    const { employees} = getLocalStorage()
    setUserData(employees)
  }, [])

  return (
    <AuthContext.Provider value={[userData,setUserData]}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
