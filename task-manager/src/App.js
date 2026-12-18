import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TaskDashboard from './components/TaskDashboard';
import AddTask from './components/addtask';
import { useState,useEffect } from "react";
import { checkStatus, addTaskToDB,fetchAllTasks } from './service/apiService';
import { all } from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
    //
     useEffect(()=>{
        doCheckServerStatus();
        doLoadTasks();
     },[])

     const doCheckServerStatus = async()=>{
      const result = await checkStatus();
      console.log(result.data);
     }
     const doLoadTasks = async()=> {
       const allTasks = await fetchAllTasks();
      console.log(allTasks.data);
      setTasks(allTasks.data)
     
     }


    const addTask = async (newTask) => {
      console.log(newTask)
      const result = await addTaskToDB(newTask);
      console.log(result.data);


       setTasks([...tasks, newTask]);
    };
    const deleteTask = (id) => {
  const updated = tasks.filter(task => task.id !== id);
  setTasks(updated);
};

  return (
    <div className="App">
     <BrowserRouter>
        <Routes>
          <Route path="/" element={<TaskDashboard tasks={tasks} deleteTask={deleteTask} />} ></Route>
        <Route path="/addtask" element={<AddTask addTask={addTask}  />}></Route>
       
        </Routes>
     </BrowserRouter>
         </div>
  );
}

export default App;