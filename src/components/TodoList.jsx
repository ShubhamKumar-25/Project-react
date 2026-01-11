import { useState } from "react";

function TodoList(){
    // This is for task
    const [tasks , setTasks] = useState([]);

    // This is for AddTask
    const [newTask , setNewTask] = useState('');

    // Function for Task addtion

    const addTask = () => {
    if(newTask.trim() !== ""){
        setTasks([...tasks, newTask]);  // ✅ Correct way
        setNewTask("");
    }
}

    // Function to delete the task 

    const deleteTask = (index) => {
        const updateTask = tasks.filter((task , i) => i !== index);
        setTasks(updateTask);
    }

    return(
        <div style={{textAlign:"center", marginTop: "50px"}}>
            <h1>📝 My To-Do List</h1>

            <input 
            type="text"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="Enter your Tasks....." 
            />
            <button onClick={addTask}>Add</button>

            <br />
            <br />

            <ul style={{listStyle: "none", padding: "0"}}>
                {tasks.map((task, index) => (
                    <li style={{margin: "10 0"}} key={index}>
                        {task}{" "}
                        <button onClick={() => deleteTask(index)} style={{marginLeft: "10px"}}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

        </div>
    )
}


export default TodoList;