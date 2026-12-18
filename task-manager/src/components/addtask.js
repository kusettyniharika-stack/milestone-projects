
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddTask({ addTask }) {
  const [title, settitle] = useState("");
  const [status, setStatus] = useState("");
  const [description, setdescription] = useState("");
  const [priority, setpriority] = useState("");
  const [duedate, setduedate] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newTask = {
      title,
      status,
      description,
      priority,
      duedate
    };

    await addTask(newTask);
    navigate("/");
  };

  return (
    <div>
      <h1>Task Manager App</h1>
      <h2>Add Task</h2>

      <form className="basic-form" onSubmit={handleSubmit}>
        <label>Task Title</label>
        <input
          type="text"
          value={title}
          onChange={(event) => settitle(event.target.value)}
          required
        />

        <label>Task Status</label>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          required
        >
          <option value="">Select Status</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="In Progress">In Progress</option>
        </select>

        <label>Task Description</label>
        <input
          type="text"
          value={description}
          onChange={(event) => setdescription(event.target.value)}
        />

        <label>Priority</label>
        <select
          value={priority}
          onChange={(event) => setpriority(event.target.value)}
          required
        >
          <option value="">Select Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <label>Due Date</label>
        <input
          type="date"
          value={duedate}
          onChange={(event) => setduedate(event.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>
    </div>
  );
}

export default AddTask;
