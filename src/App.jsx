import React,{useContext, useEffect, useState} from 'react'
import EmployeeDashboard from "./components/dashboard/EmployeeDashboard"
import Login from './components/Auth/Login'
import AdminDashboard from "./components/dashboard/AdminDashboard"
import { use } from 'react'
import { getLocalstorage, setLocalstorage } from './utils/LocalStorage'
import { AuthContext } from './context/AuthProvider'
import toast from 'react-hot-toast'

const App = () => {

    useEffect(() => {
      setLocalstorage()
      getLocalstorage()
    
    }, [])

  const [user, setUser] = useState(null)
  const [loggedInUser, setLoggedInUser] = useState(null);
  const AuthData = useContext(AuthContext);
  console.log(AuthData)
  
          

  useEffect(() => {
    
    if (AuthData) {
      const loggedInUser = localStorage.getItem("loggedInUser")
      if (loggedInUser) {
        setUser(loggedInUser.role)
      }
    }


  }, [AuthData])

  useEffect(() => {
    
  }, [])
  


  const handleLogin = (email, password) => {
  if (email === 'admin@example.com' && password === '123') {
    setUser('admin');
    localStorage.setItem("loggedInUser", JSON.stringify({ role: 'admin' }));
    toast.success("Admin logged in successfully!");
  } else if (AuthData) {
    const employee = AuthData.employees.find(
      (e) => email === e.email && e.password === password
    );

    if (employee) {
      setUser('employee');
      setLoggedInUser(employee);
      localStorage.setItem("loggedInUser", JSON.stringify({ role: 'employee' }));
      toast.success(`Welcome, ${employee.email}`);
    } else {
      toast.error("Invalid employee credentials");
    }
  } else {
    toast.error("Invalid credentials");
  }
};


  // handleLogin('admin@me.com', 123)

  

  
  return (
    <>
      {
        !user ? <Login handleLogin={ handleLogin } /> : ''
      }
      {
        user === 'admin' ? (
          <AdminDashboard />
        ) : user === 'employee' ? (
          <EmployeeDashboard data={loggedInUser} />
        ) : null
      }

      2.14


      {/* <AdminDashboard/> */}
     {/* <EmployeeDashboard /> */}
     
    </>
  )
}

export default App