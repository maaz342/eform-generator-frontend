import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export default function GoogleSuccess() {
  const [params] = useSearchParams();

  useEffect(() => {
    const token = params.get("token");
    if (token) {
      localStorage.setItem("token", token);
      alert("Google login successful!");
      window.location.href = "/profile";
    }
  }, [params]);

  return <div className="container mt-4">Logging in with Google...</div>;
}
