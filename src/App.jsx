import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  const [show, setShow] = useState("all");

  function addTask() {
    if (task === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      name: task,
      status: "pending"
    };

    setList([...list, newTask]);
    setTask("");
  }

  function changeStatus(id) {
    const updatedList = list.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          status: item.status === "pending" ? "completed" : "pending"
        };
      }
      return item;
    });

    setList(updatedList);
  }

  const pendingCount = list.filter(item => item.status === "pending").length;
  const completedCount = list.filter(item => item.status === "completed").length;

  return (
  <div className="box">
    <h3>Todo List</h3>

    <h4>New Task</h4>
    <input
      type="text"
      placeholder="Enter task"
      value={task}
      onChange={(e) => setTask(e.target.value)}
    />
    <button onClick={addTask}>Add</button>

    <h4>Task Count</h4>
    <p>Pending Tasks: {pendingCount}</p>
    <p>Completed Tasks: {completedCount}</p>

    <h4>Filter Tasks</h4>
    <div className="filters">
      <button onClick={() => setShow("all")}>All</button>
      <button onClick={() => setShow("pending")}>Pending</button>
      <button onClick={() => setShow("completed")}>Completed</button>
    </div>

    <h4>Task List</h4>
    <ul>
      {list.map((item) => {
        if (show === "pending" && item.status !== "pending") return null;
        if (show === "completed" && item.status !== "completed") return null;

        return (
          <li key={item.id}>
            <span
              style={{
                textDecoration:
                  item.status === "completed" ? "line-through" : "none"
              }}
            >
              {item.name}
            </span>
            <button onClick={() => changeStatus(item.id)}>
              {item.status === "pending" ? "Done" : "Undo"}
            </button>
          </li>
        );
      })}
    </ul>
  </div>
);

}

export default App;
