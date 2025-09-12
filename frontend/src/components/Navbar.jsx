import { useNavigate } from "react-router-dom";
import { BiLogOut } from "react-icons/bi";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      <nav className=" flex justify-between items-center bg-sky-600 text-sky-200 text-xl h-max p-2">
        <div>APPLOGO</div>
        <div className="flex items-center gap-2 text-sm text-sky-900">
          Logout
          <div className="text-2xl text-sky-200 cursor-pointer" onClick={handleLogout}>
            <BiLogOut />
          </div>
        </div>
      </nav>
    </>
  );
}
