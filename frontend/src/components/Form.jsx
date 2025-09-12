import { useState } from "react"
import { addTask } from "../services/taskServices";

export default function Form({ refresh }) {

  const [title, setTitle] = useState('')

  const handleChange = (e) => {
    setTitle(e.target.value);
  }
  const handleAdd = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user'))
    const data = { title:title,user:user.name,user_id:user.id }
    if (title.trim() !== null) {
      addTask(data);
      refresh();
      setTitle('');
    }
  }
  const handleKeyDown = (e) => {
    if (e.key === "Enter")
      {
        handleAdd(e);
      } 
  }
  return (
    <>
      <div className="flex flex-col items-center">
        <h1
          className="text-2xl font-bold">
          Add New Task
        </h1>
        <div className="flex flex-col items-center ">
          <input
            type="text"
            name="title"
            value={title}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            required={true}
            placeholder="Enter Task Here"
            className="border rounded-2xl  m-6 p-2 bg-gradient-to-br from-sky-200 to-sky-500"
          />
          {title.trim() !== "" && (
            <button
              className="w-max text-lg bg-gradient-to-br from-sky-300 to-sky-600 border rounded-2xl  px-6 py-1 hover:from-sky-500 hover:to-sky-300 hover:-translate-y-1 hover:shadow-[0_3px_0_rgba(0,0,0,0.5)]  transition duration-200 ease-linear cursor-pointer "
              onClick={handleAdd}
              
            >
              ADD
            </button>
          )}
        </div>
      </div>
    </>
  )
}