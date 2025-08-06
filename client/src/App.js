import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminLog from "./pages/AdminLog"; // ✅ Make sure the file path is correct
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin/logs" element={<AdminLog />} /> {/* ✅ */}
      </Routes>
    </Router>
  );
}

export default App;
