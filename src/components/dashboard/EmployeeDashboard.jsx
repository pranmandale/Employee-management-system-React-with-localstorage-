import React from 'react'
import Headers from '../others/Headers'
import TaskListNumbers from '../others/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = (props) => {
  console.log(props)
  return (
      <div className='p-10 bg-[#1C1C1C] h-screen '>
      <Headers data={props} />
      <TaskListNumbers data={props} />
      <TaskList data={props} />
    </div>
  )
}

export default EmployeeDashboard