import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { GoogleLogin } from "@react-oauth/google";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      alert("Login successful!");
      window.location.href = "/profile";
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="card shadow-lg p-4 col-md-5">
        <h3 className="text-center mb-4">User Login</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              className="form-control"
              placeholder="Enter your email"
              name="email"
              type="email"
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              name="password"
              onChange={handleChange}
              required
            />
          </div>
          <button className="btn btn-primary w-100 mb-2">Login</button>
        </form>

        <div className="text-center mb-3">
          <span>Don’t have an account? </span>
          <Link to="/register" className="text-primary fw-bold">
            Register
          </Link>
        </div>

        <div className="text-center">
          <h6 className="mb-3">Or login with Google</h6>
          <GoogleLogin
            onSuccess={() => {
              window.location.href = "http://localhost:5000/api/auth/google";
            }}
            onError={() => {
              console.log("Google Login Failed");
            }}
          />
        </div>
      </div>
    </div>
  );
}
