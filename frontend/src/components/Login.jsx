import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { logUser } from "../services/taskServices";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setmessage] = useState("")

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (email != "" && password != "") {
      const data = { email: email, password: password };
      const res = await logUser(data);
      if (res.message=="success"){
        localStorage.setItem('user',JSON.stringify({name:res.name,id:res.id,token:res.token}))
         navigate("/todo");
      }else{
        setmessage(res)
      }
      
    }
  };

  return (
    <>
      <form onSubmit={handleLogin}>
        <div>
          <p>LOGIN</p>
        </div>
        <div>
          <label>EMAIL</label>
          <input
            className="border"
            type="text"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label>PASSWORD</label>
          <input
            className="border"
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <button className="border" type="submit">
            LOGIN
          </button>
        </div>
         {message && <p>{message}</p>} 
      </form>
      <div>
        <p>Doesn't Have an account?</p>
        <Link to="/register">Create Account</Link>
      </div>
    </>
  );
}
