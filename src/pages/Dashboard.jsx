import React from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const logoutUser = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", marginTop: 100 }}>
      <h1>Welcome! User</h1>

      <button
        onClick={logoutUser}
        style={{
          padding: 10,
          marginTop: 20,
          background: "red",
          color: "white",
        }}
      >
        Logout
      </button>
    </div>
  );
}
