
import { useState } from "react";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiLogIn,
  FiShield,
} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { login } from "../../services/authService";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      remember: false,
    },

    onSubmit: async (values) => {
      try {
        setError("");
        setLoading(true);

        const response = await login({
          email: values.email,
          password: values.password,
        });

        const token = response.data.accessToken;

        localStorage.setItem("accessToken", token);

        navigate("/dashboard");
      } catch (error) {
        setError(
          error.response?.data?.message || "Login failed. Please try again."
        );
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="login-page">
      <div className="login-heading">
        <span className="login-badge">
          <FiShield />
          Secure Sign In
        </span>

        <h1>Welcome back</h1>

        <p>
          Sign in to your LinkVault account to access your saved links
          <br />
          and collections.
        </p>
      </div>

      <div className="login-card">
        <form onSubmit={formik.handleSubmit}>
          <div className="login-field">
            <label>EMAIL ADDRESS</label>

            <div className="login-input">
              <FiMail className="login-icon" />

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                required
              />
            </div>
          </div>

          <div className="login-field">
            <div className="login-label-row">
              <label>PASSWORD</label>
              <Link to="/forget-password">Forgot password?</Link>
            </div>

            <div className="login-input">
              <FiLock className="login-icon" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formik.values.password}
                onChange={formik.handleChange}
                required
              />

              <button
                type="button"
                className="login-eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <label className="login-remember">
            <input
              type="checkbox"
              name="remember"
              checked={formik.values.remember}
              onChange={formik.handleChange}
            />
            Remember me on this device
          </label>

          {error && <p className="login-error">{error}</p>}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? (
              "Signing in..."
            ) : (
              <>
                <FiLogIn />
                Sign In
              </>
            )}
          </button>
        </form>

        <div className="login-divider">
          <span></span>
          OR CONTINUE WITH
          <span></span>
        </div>

        <div className="login-social">
          <button type="button">
            <FcGoogle />
            Google
          </button>

          <button type="button">
            <FaGithub />
            GitHub
          </button>
        </div>

        <p className="login-footer">
          Don't have an account?{" "}
          <Link to="/register">Create one now →</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
