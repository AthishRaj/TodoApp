import { Link } from "react-router-dom"
import { FaArrowCircleRight } from "react-icons/fa";


export default function Landing() {
  return (
    <>
      <div className="h-screen ">
        <div className="h-full text-sky-900 flex bg-radial from-sky-300 to-sky-600 flex-col items-center justify-center">
          <h1 className="text-2xl sm:text-5xl font-extrabold absolute top-60 ">
            Welcome To My ToDo App
          </h1>
          <div className="group text-2xl font-bold  from-sky-300 to-sky-600 hover:border-2 border-sky-900/20 rounded-2xl py-3 px-6 m-10 cursor-pointer hover:-translate-1 hover:from-sky-500 hover:to-sky-600 active:scale-100 hover:shadow-[4px_4px_0_rgba(0,0,0,0.5)] transition duration-200 ease-linear ">
            <Link
              to="/register"
              className="flex items-center gap-3 translate-x-3 group-hover:translate-x-0 transition duration-200 ease-linear"
            >
              Let's Go
              <div className="scale-150 translate-x-3 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition duration-200 ease-linear">
                <FaArrowCircleRight />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}