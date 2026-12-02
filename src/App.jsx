
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Home() {
  return <h2>Welcome to Student Management System</h2>;
}

function Register() {
  return (
    <div>
      <h2>Student Registration</h2>
      <input placeholder="Name" /><br />
      <input placeholder="Email" /><br />
      <input placeholder="Password" type="password" /><br />
      <button>Register</button>
    </div>
  );
}

function Login() {
  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email" /><br />
      <input placeholder="Password" type="password" /><br />
      <button>Login</button>
    </div>
  );
}

function Contact() {
  return <h2>Contact: mradulraghav99@gmail.com</h2>;
}

function About() {
  return <h2>This application manages student information.</h2>;
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/register">Register</Link> |{" "}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/contact">Contact</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
