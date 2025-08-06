import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/register", { email, password });
      alert("Registration successful!");
      navigate("/");
    } catch (err) {
      alert("User already exists or error occurred!");
    }
  };

  return (
    <div style={{ backgroundColor: "#fff8e1", height: "100vh", padding: "2rem" }}>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required /><br />
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} required /><br />
        <button type="submit">Register</button>
        <p>Already have an account? <span onClick={() => navigate("/")} style={{color: "blue", cursor: "pointer"}}>Login here</span></p>
      </form>
    </div>
  );
};

export default Register;
