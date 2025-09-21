import './index.css'

const Task = props => {
  const {taskdetails} = props
  const {taskname, tagName} = taskdetails

  return (
    <li className="task">
      <p className="task-name">{taskname}</p>
      <p className="para">{tagName}</p>
    </li>
  )
}

export default Task
