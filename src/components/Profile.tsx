import { useEffect, useState } from "react";
import api from "../services/api";

export default function Profile() {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    nationality: "",
    dateOfBirth: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  // Fetch profile on load
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/users/profile", {
          headers: { Authorization: "Bearer " + localStorage.getItem("token") },
        });
        setProfile(res.data);
      } catch (err) {
        console.error("Failed to load profile", err);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const res = await api.put("/users/profile", profile, {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") },
      });
      setProfile(res.data);
      setIsEditing(false);
      alert("Profile updated!");
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center mt-5">
      <div className="card shadow-lg p-4 col-md-6 col-lg-5">
        <h3 className="text-center mb-4">Profile Management</h3>
        <form>
          <input
            className="form-control mb-3"
            placeholder="First Name"
            name="firstName"
            value={profile.firstName}
            onChange={handleChange}
            disabled={!isEditing}
          />
          <input
            className="form-control mb-3"
            placeholder="Last Name"
            name="lastName"
            value={profile.lastName}
            onChange={handleChange}
            disabled={!isEditing}
          />
          <input
            className="form-control mb-3"
            placeholder="Gender"
            name="gender"
            value={profile.gender}
            onChange={handleChange}
            disabled={!isEditing}
          />
          <input
            className="form-control mb-3"
            placeholder="Nationality"
            name="nationality"
            value={profile.nationality}
            onChange={handleChange}
            disabled={!isEditing}
          />
          <input
            type="date"
            className="form-control mb-3"
            name="dateOfBirth"
            value={profile.dateOfBirth?.slice(0, 10)}
            onChange={handleChange}
            disabled={!isEditing}
          />

          <div className="d-flex justify-content-center">
            {!isEditing ? (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="btn btn-outline-secondary w-50"
              >
                Edit
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSave}
                className="btn btn-primary w-50"
              >
                Save
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
