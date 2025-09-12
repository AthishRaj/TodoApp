import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Tasks from "./components/Tasks";
import Landing from "./components/Landing";
import Register from "./components/Register";
import Login from "./components/Login";
import Navbar from "./components/Navbar";

const CheckNavbAr = () => {
  const location = useLocation();
  const hidden = ["/", "/register", "/login"];

  if (hidden.includes(location.pathname)) {
    return null;
  }
  return <Navbar />;
};

function App() {
  return (
    <>
      <div className="cursor-default">
        <Router>
          <CheckNavbAr />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/todo" element={<Tasks />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Router>
      </div>
    </>
  );
}

export default App;
