import { useState } from "react";
import api from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    gender: "",
    nationality: "",
    dateOfBirth: "",
    picture: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register", {
        ...form,
        dateOfBirth: form.dateOfBirth ? new Date(form.dateOfBirth) : undefined,
      });
      alert("Registered successfully! Token: " + res.data.token);
      navigate("/login");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="card shadow-lg p-4 col-md-6 col-lg-5">
        <h3 className="text-center mb-4">User Registration</h3>
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">First Name</label>
              <input
                className="form-control"
                placeholder="Enter first name"
                name="firstName"
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Last Name</label>
              <input
                className="form-control"
                placeholder="Enter last name"
                name="lastName"
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              className="form-control"
              placeholder="Enter your email"
              type="email"
              name="email"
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

          <button className="btn btn-primary w-100 mb-3">Register</button>

          <div className="text-center mb-3">
            <span>Already have an account? </span>
            <Link to="/login" className="text-primary fw-bold">
              Login
            </Link>
          </div>
        </form>

        {/* Google Register Section */}
        <div className="text-center">
          <h6 className="mb-3">Or register with Google</h6>
          <GoogleLogin
            onSuccess={() => {
              window.location.href = "http://localhost:5000/api/auth/google";
            }}
            onError={() => {
              console.log("Google Register Failed");
            }}
          />
        </div>
      </div>
    </div>
  );
}
