import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  Moon,
  Sun,
  ArrowRight,
} from "lucide-react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../services/authService";
import { FcGoogle } from "react-icons/fc";
import { FaDiscord, FaFacebook } from "react-icons/fa";
import { motion } from "framer-motion";
import Logo3D from "../components/Logo3D";
import Background3D from "../components/Background3D";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState(location.state?.message || "");

  const handleLogin = async (
  e: React.FormEvent<HTMLFormElement>
) => {

  e.preventDefault();

  setMessage("");
  setIsError(false);

  if (!username.trim() || !password) {
    setIsError(true);
    setMessage("Please enter your email and password.");
    return;
  }

  try {

    setLoading(true);

    const response = await loginUser(
      {
        email: username.trim(),
        password,
      },
      rememberMe
    );

    if (response.role === "ADMIN") {

      navigate("/admin/dashboard", {
        replace: true,
      });

    } else if (response.role === "STUDENT") {

      navigate("/student/dashboard", {
        replace: true,
      });

    } else {

      setIsError(true);
      setMessage("Invalid account role.");
    }

  } catch (error: unknown) {

    setIsError(true);

    if (axios.isAxiosError(error)) {

      setMessage(
        error.response?.data?.message ||
        "Login failed. Please check your credentials."
      );

    } else {

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    }

  } finally {

    setLoading(false);
  }
};
  const handleSocialLogin = (provider: string) => {
    setMessage(`${provider} authentication is not connected.`);
  };

  return (
    <div className={`login-page ${darkMode ? "dark" : ""}`}>
      <Background3D />

      <motion.button
        className="theme-toggle"
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle color theme"
      >
        {darkMode ? <Sun size={23} /> : <Moon size={23} />}
      </motion.button>

      <motion.main
        className="login-container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {/* 3D Logo */}

        <div className="logo-container">
          <Logo3D />
        </div>

        {/* Heading */}

        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Sign in to continue</p>
        </div>

        {/* Login Form */}

        <form className="login-form" onSubmit={handleLogin}>
          <div className="input-container">
            <UserRound size={23} />

            <input
              type="text"
              placeholder="Username or Email"
              aria-label="Username or Email"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-container">
            <LockKeyhole size={23} />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              aria-label="Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="password-toggle"
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <Eye size={22} />
              ) : (
                <EyeOff size={22} />
              )}
            </button>
          </div>

          {/* Remember Me & Forgot Password */}

          <div className="login-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />

              <span>Remember Me</span>
            </label>

            <button
              type="button"
              className="forgot-password"
              onClick={() =>
                setMessage("Password reset is not connected.")
              }
            >
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            <span>
              {loading ? "Signing In..." : "Login"}
            </span>

            <span className="arrow-container">
              <ArrowRight size={20} />
            </span>
          </button>
        </form>
        <div className="login-signup-link">
          <p>
            Don't have an account?{" "}
            <Link to="/signup">Sign Up</Link>
          </p>
        </div>
        {/* Divider */}

        <div className="login-divider">
          <span />
          <p>OR CONTINUE WITH</p>
          <span />
        </div>

        {/* Social Login */}

        <div className="social-buttons">
          <motion.button
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Sign in with Google"
            onClick={() => handleSocialLogin("Google")}
          >
            <FcGoogle size={34} />
          </motion.button>

          <motion.button
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Sign in with Discord"
            onClick={() => handleSocialLogin("Discord")}
          >
            <FaDiscord size={34} color="#5865F2" />
          </motion.button>

          <motion.button
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Sign in with Facebook"
            onClick={() => handleSocialLogin("Facebook")}
          >
            <FaFacebook size={34} color="#0866FF" />
          </motion.button>
        </div>

        <p className="login-footer">
          PLAY • COMPETE • GROW TOGETHER
        </p>
              {message && (
  <p
    className={`login-message ${
      isError ? "error" : "success"
    }`}
  >
    {message}
  </p>
)}
      </motion.main>
    </div>
  );
}