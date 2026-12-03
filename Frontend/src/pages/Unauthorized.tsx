import { ShieldAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  logoutUser,
} from "../services/authService";

const Unauthorized = () => {

  const navigate = useNavigate();

  const handleBack = () => {
    logoutUser();
    navigate("/login", { replace: true });
  };

  return (

    <div
      style={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "20px",
        padding: "25px",
        textAlign: "center",
        background: "#f1f5fb",
        color: "#17233c",
      }}
    >

      <ShieldAlert
        size={80}
        color="#dc2626"
      />

      <h1 style={{ fontSize: "65px" }}>
        403
      </h1>

      <h2>Access Denied</h2>

      <p>
        You do not have permission to access this page.
      </p>

      <button
        className="erp-primary-button"
        onClick={handleBack}
      >
        Back to Login
      </button>

    </div>
  );
};

export default Unauthorized;