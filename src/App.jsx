import { useState } from "react"


const App = () => {

  const [inputText, setInputText] = useState('')

  const [task, settask] = useState([])

  function taskhandler(){
    if (inputText.trim()!==""){
      settask([...task, {
        text: inputText, iscompleted:false
      }])
      setInputText("")
    }
  }

  function deleteTaskHandler(indexToDelete) {
  const updatedtask = task.filter((_, idx) => idx !== indexToDelete)
  settask(updatedtask)
}

  function toggleCompleteHandler(indexToToggle) {
    
    const updatedTasks = task.map((item, idx) => {
      if (idx === indexToToggle) {
        return { ...item, isCompleted: !item.isCompleted } 
      }
      return item;
    })
    settask(updatedTasks)
  }
  

  

  return (
    <div className="box1">
        <h1>Your ToDo's</h1>
        <p>Total task :{task.length}</p>
        <p>Completed task:{task.filter((item)=>item.isCompleted).length}</p>
      <div className="box">

        <input type="text" placeholder='Enter your task' value={inputText} onChange={(e)=>{
          setInputText(e.target.value)
        }} />

        <button onClick={taskhandler} >Add Task</button>

      </div>
      <ul>
        {task.map((item, idx)=>{
          return <li key={idx}>
            <input 
                type="checkbox" 
                checked={item.isCompleted}
                onChange={() => toggleCompleteHandler(idx)}
              />
              <span style={{ textDecoration: item.isCompleted ? 'line-through' : 'none', flex: 1, marginLeft: '10px' }}>
                {item.text}
              </span>
              <button onClick={() => deleteTaskHandler(idx)}>Delete</button>
          </li>
        })}
      </ul>
    </div>
  )
}

export default App
