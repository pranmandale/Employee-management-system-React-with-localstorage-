import React, {useState, useEffect} from 'react'
import { createContext } from 'react'
import { getLocalstorage } from '../utils/LocalStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    
    const [userData, setUserData] = useState(null)

    // const data = getLocalstorage()
    // // console.log(data.employees)
    // console.log(data)

    useEffect(() => {
        const { employees, admin } = getLocalstorage();
        setUserData({ employees, admin })
    
    }, [])
    

  return (
      <div>
          <AuthContext.Provider value={userData}>
             {children}
          </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider