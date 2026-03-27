import { useSelector } from "react-redux"

function App() {


  const tasks = useSelector((state) => state.tasks);  



  return (
    <>
     <h1>Task Manager</h1>
      {tasks.tasks.map((taskGroup) => ( 
        <div key={taskGroup.date}>
          <h2>{taskGroup.date}</h2>
          {taskGroup.tasks.map((task) => (
            <div key={task.id}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <span>{task.status}</span>
            </div>
          ))}
        </div>
      ))} 
    </>
  )
}

export default App
