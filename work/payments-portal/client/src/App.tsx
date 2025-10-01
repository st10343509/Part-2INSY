import { Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Payment from "./pages/Payment";

export default function App() {
  return (
    <div style={{ maxWidth: 800, margin: "2rem auto", fontFamily: "system-ui, sans-serif" }}>
      <nav style={{ display: "flex", gap: 12, marginBottom: 24 }}>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/payment">Payment</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="*" element={<div>Not found</div>} />
      </Routes>
    </div>
  );
}
