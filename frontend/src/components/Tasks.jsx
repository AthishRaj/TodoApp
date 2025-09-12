import { useState, useEffect } from "react";
import axios from "axios";
import { deleteTask, updateTask } from "../services/taskServices";
import Form from "./Form";
import { FaTrashAlt } from "react-icons/fa";



export default function Tasks() {
  const [task, setTask] = useState([]);

  const getAuthHeader = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user ? user.token : null;
    return { Authorization: `Bearer ${token}` };
  };

  useEffect(() => {
    // console.log("running")
    fetchTasks();
  }, []);
  const fetchTasks = async () => {
    try {
      const { data } = await axios.get("http://localhost:3000/todo", {
        headers: getAuthHeader(),
      });
      // console.log(data)
      setTask(data);
    } catch (error) {
      console.error("failed to get tasks", error.message);
    }
  };
  const handleCheck = async (id, status) => {
    try {
      // console.log(status)
      const data = { isDone: status };
      await updateTask(id, data);
      await fetchTasks();
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      await fetchTasks();
    } catch (error) {
      console.log(error.message);
    }
  };

  

  return (
    <>
      <div className="text-sky-900 h-screen w-full flex bg-gradient-to-br from-sky-300 to-sky-600 m-auto">
        <div className="m-auto flex flex-col items-center justify-center rounded-3xl hover:shadow-[8px_8px_5px_rgba(0,0,0,0.5)] hover:-translate-2 pt-6 hover:border border-black/10 transition duration-200 ease-linear">
          <h1 className="text-4xl font-extrabold my-3">ToDo List</h1>
          <div className="">
            {task.length > 0 ? (
              <ul className="">
                {task.map((t) => (
                  <li
                    key={t._id}
                    className="flex items-center justify-between bg-sky-300 m-2 rounded-2xl"
                  >
                    <input
                      type="checkbox"
                      checked={t.isDone}
                      className=" appearance-none border size-5 rounded-lg checked:bg-gradient-to-br from-green-400 to-green-700 m-2 cursor-pointer hover:border-2 hover:scale-120 active:scale-50 transition duration-200 ease-linear"
                      onChange={() => handleCheck(t._id, !t.isDone)}
                    />

                    <span
                      className={
                        t.isDone
                          ? "line-through text-sky-600 text-lg italic m-2"
                          : "text-lg m-2"
                      }
                    >
                      {t.title}
                    </span>
                    {/* <button>EDIT</button> */}
                    <button
                      onClick={() => handleDelete(t._id)}
                      className=" py-2 border rounded-2xl px-2 m-2 hover:-translate-y-0.5 hover:shadow-[0_2px_0_rgba(0,0,0,0.5)] hover:text-red-700 cursor-pointer transition duration-200 ease-linear "
                    >
                      <FaTrashAlt />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No Tasks</p>
            )}
          </div>
          <div className="m-6">
            <Form refresh={fetchTasks} />
          </div>
        </div>
      </div>
    </>
  );
}
