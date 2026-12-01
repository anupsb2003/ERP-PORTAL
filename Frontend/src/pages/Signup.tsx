import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { signupUser } from "../services/authService";
import {
  UserRound,
  Mail,
  LockKeyhole,
  ShieldCheck,
  Eye,
  EyeOff,
  Moon,
  Sun,
  ArrowRight,
} from "lucide-react";

import { FcGoogle } from "react-icons/fc";
import { FaDiscord, FaFacebook } from "react-icons/fa";

import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

import Logo3D from "../components/Logo3D";
import Background3D from "../components/Background3D";

import "./Login.css";
import "./Signup.css";

interface SignupForm {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function Signup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [agreeTerms, setAgreeTerms] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState<SignupForm>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSignup = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  setMessage("");
  setIsError(false);

  // Validate empty fields
  if (
    !formData.fullName.trim() ||
    !formData.email.trim() ||
    !formData.password ||
    !formData.confirmPassword
  ) {
    setIsError(true);
    setMessage("Please fill in all fields.");
    return;
  }

  // Validate password length
  if (formData.password.length < 8) {
    setIsError(true);
    setMessage("Password must contain at least 8 characters.");
    return;
  }

  // Validate confirm password
  if (formData.password !== formData.confirmPassword) {
    setIsError(true);
    setMessage("Passwords do not match.");
    return;
  }

  // Validate terms and conditions
  if (!agreeTerms) {
    setIsError(true);
    setMessage("Please accept the terms and conditions.");
    return;
  }

  try {
    setLoading(true);

    // Send data to Spring Boot
    const response = await signupUser({
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      password: formData.password,
    });

    console.log("Signup response:", response);

    setIsError(false);
    setMessage("Account created successfully!");

    // Navigate to login page
    navigate("/login", {
      replace: true,
      state: {
        message: "Account created successfully. Please login.",
      },
    });

  } catch (error: unknown) {

    setIsError(true);

    if (axios.isAxiosError(error)) {
      if (!error.response) {
        setMessage(
          "Unable to connect to the backend. Please check your server."
        );
      } else {
        setMessage(
          error.response.data?.message ||
          "Registration failed. Please try again."
        );
      }
    } else {
      setMessage("Something went wrong.");
    }

  } finally {
    setLoading(false);
  }
};

  const handleSocialSignup = (provider: string) => {
    setIsError(false);
    setMessage(
      `${provider} authentication is not connected.`
    );
  };

  return (
    <div
      className={`login-page signup-page ${
        darkMode ? "dark" : ""
      }`}
    >
      {/* 3D Background */}

      <Background3D />

      {/* Theme Toggle */}

      <motion.button
        className="theme-toggle"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle color theme"
      >
        {darkMode ? (
          <Sun size={23} />
        ) : (
          <Moon size={23} />
        )}
      </motion.button>

      {/* Signup Container */}

      <motion.main
        className="login-container signup-container"
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 30 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.7,
        }}
      >
        {/* 3D Logo */}

        <div className="logo-container">
          <Logo3D />
        </div>

        {/* Heading */}

        <div className="login-heading">
          <h1>Create Account</h1>
          <p>Join us and get started</p>
        </div>

        {/* Signup Form */}

        <form
          className="login-form signup-form"
          onSubmit={handleSignup}
        >
          {/* Full Name */}

          <div className="input-container">
            <UserRound size={23} />

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              aria-label="Full Name"
              autoComplete="name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email Address */}

          <div className="input-container">
            <Mail size={23} />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              aria-label="Email Address"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}

          <div className="input-container">
            <LockKeyhole size={23} />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              aria-label="Password"
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={8}
            />

            <button
              type="button"
              className="password-toggle"
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? (
                <Eye size={22} />
              ) : (
                <EyeOff size={22} />
              )}
            </button>
          </div>

          {/* Confirm Password */}

          <div className="input-container">
            <ShieldCheck size={23} />

            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              name="confirmPassword"
              placeholder="Confirm Password"
              aria-label="Confirm Password"
              autoComplete="new-password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              className="password-toggle"
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
            >
              {showConfirmPassword ? (
                <Eye size={22} />
              ) : (
                <EyeOff size={22} />
              )}
            </button>
          </div>

          {/* Terms and Conditions */}

          <label className="signup-terms">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) =>
                setAgreeTerms(e.target.checked)
              }
              required
            />

            <span>
              I agree to the{" "}
              <span className="terms-link">
                Terms & Conditions
              </span>
            </span>
          </label>

          {/* Error Message */}

          {message && isError && (
            <motion.p
              className="signup-message error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              role="alert"
            >
              {message}
            </motion.p>
          )}

          {/* Signup Button */}

          <button
  type="submit"
  className="login-button signup-button"
  disabled={loading}
>
  <span>
    {loading ? "Creating Account..." : "Sign Up"}
  </span>

  <span className="arrow-container">
    <ArrowRight size={20} />
  </span>
</button>
        </form>

        {/* Divider */}

        <div className="login-divider">
          <span />
          <p>OR SIGN UP WITH</p>
          <span />
        </div>

        {/* Social Signup */}

        <div className="social-buttons">
          <motion.button
            type="button"
            whileHover={{ y: reduceMotion ? 0 : -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Sign up with Google"
            onClick={() =>
              handleSocialSignup("Google")
            }
          >
            <FcGoogle size={34} />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: reduceMotion ? 0 : -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Sign up with Discord"
            onClick={() =>
              handleSocialSignup("Discord")
            }
          >
            <FaDiscord
              size={34}
              color="#5865F2"
            />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: reduceMotion ? 0 : -5 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Sign up with Facebook"
            onClick={() =>
              handleSocialSignup("Facebook")
            }
          >
            <FaFacebook
              size={34}
              color="#0866FF"
            />
          </motion.button>
        </div>

        {/* Login Navigation */}

        <div className="signup-login-link">
          <p>
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>
        </div>

        {/* Footer */}

        <p className="login-footer">
          PLAY • COMPETE • GROW TOGETHER
        </p>

        {message && !isError && (
          <p
            className="signup-message info"
            role="status"
          >
            {message}
          </p>
        )}
      </motion.main>
    </div>
  );
}