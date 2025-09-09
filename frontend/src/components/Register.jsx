import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import { addUser } from "../services/taskServices";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const validateEmail = (value) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(value);
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (value != "") {
      if (!validateEmail(value)) {
        setError("Please enter a valid email address");
      } else {
        setError("");
      }
    } else {
      setError("");
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    console.log(name, email, password);
    if (name != "" || email != "" || password != "") {
      const data = {
        name: name,
        email: email,
        password: password,
      };
      addUser(data);
      navigate("/todo");
    }
  };
  return (
    <>
      <form onSubmit={handleRegister}>
        <div>
          <div>
            <h1>CREATE ACCOUNT</h1>
          </div>
          <div>
            <div>
              <label>NAME</label>
              <input
                className="border"
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label>EMAIL</label>
              <input
                className="border"
                type="text"
                name="email"
                value={email}
                onChange={handleEmailChange}
              />
              {error && <div>{error}</div>}
            </div>
            <div>
              <label>PASSWORD</label>
              <input
                className="border"
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div>
              <button className="border" type="submit">
                SUBMIT
              </button>
            </div>
            <div>
              <p>Already have an account?</p>
              <Link to="/login">LOGIN</Link>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}
