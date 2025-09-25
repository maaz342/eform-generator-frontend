import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/users/profile"); // Fetch current user profile
        setUser(res.data);
      } catch {
        setUser(null);
      }
    };
    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); // Clear stored token
    window.location.href = "/login";  // Redirect to login
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm px-4">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold text-warning" to="/">
          E-Form
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">


            {user && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/profile">
                    Profile
                  </Link>
                </li>
                {user.isAdmin && (
                  <li className="nav-item">
                    <Link className="nav-link  fw-bold" to="/admin">
                      Admin
                    </Link>
                  </li>
                )}
               <li className="nav-item">
  <button
    onClick={handleLogout}
    className="nav-link btn btn-link  fw-bold"
    style={{ textDecoration: "none" }}
  >
    Logout
  </button>
</li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
