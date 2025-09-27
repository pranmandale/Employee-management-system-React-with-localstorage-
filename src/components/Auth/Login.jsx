import React, { useState } from 'react'


const Login = ({ handleLogin}) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    // console.log("Email : ", email);
    // console.log("Password : ", password);
    handleLogin(email, password);

    setEmail("");
    setPassword("")
  }

  return (
    <div className='flex h-screen w-screen justify-center items-center'>
      <div className='border-2 rounded-xl border-emerald-600 p-20'>
        <form
          onSubmit={(e) => {
            submitHandler(e)
          }}
          className='flex flex-col items-center justify-center p-4'>
          <input 
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            type="email"
            placeholder='Enter Email'
            required

            className=' border-2 border-emerald-600 rounded-full py-2 px-10 text-xl outline-none bg-transparent
            placeholder:text-gray-400'
          />

          <input
            value={password}
            onChange={(e) => {
                setPassword(e.target.value)
            }}  
            type="password"
            placeholder='Enter Password'
            required


            className=' border-2 border-emerald-600 rounded-full py-2 px-10 text-xl outline-none mt-3 bg-transparent
            placeholder:text-gray-400 '
          />

          <button
           
            type="submit"
            className='text-white border-2 border-none bg-emerald-600 rounded-full py-2 px-8 text-xl outline-none mt-5 '  
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login;