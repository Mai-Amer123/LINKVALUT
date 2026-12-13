
import { useState } from "react";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaGoogle,
  FaGithub,
  FaShieldAlt,
} from "react-icons/fa";
import { FiEye, FiEyeOff, FiUserPlus } from "react-icons/fi";
import { signup } from "../../services/authService";

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      agree: false,
    },

    validate: (values) => {
      const errors = {};

      if (!values.name.trim()) {
        errors.name = "Name is required";
      }

      if (!values.email) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = "Invalid email address";
      }

      if (!values.password) {
        errors.password = "Password is required";
      } else if (
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(
          values.password
        )
      ) {
        errors.password =
          "Password must be 8+ characters with uppercase, lowercase, number and special character";
      }

      if (!values.confirmPassword) {
        errors.confirmPassword = "Please confirm your password";
      } else if (values.confirmPassword !== values.password) {
        errors.confirmPassword = "Passwords do not match";
      }

      if (!values.agree) {
        errors.agree = "You must agree to the terms";
      }

      return errors;
    },

    onSubmit: async (values) => {
      try {
        setError("");
        setLoading(true);

        await signup({
          name: values.name,
          email: values.email,
          password: values.password,
          confirmPassword: values.confirmPassword,
        });

        navigate("/verify-otp", {
          state: { email: values.email },
        });
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Registration failed. Please try again."
        );
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="register-page">
      <div className="register-heading">
        <span className="register-badge">
          <FaShieldAlt /> Free Vault Account
        </span>

        <h1>Create your account</h1>

        <p>
          Join LinkVault to store, tag, and organize all your essential
          <br />
          bookmarks in one secure vault.
        </p>
      </div>

      <div className="register-card">
        <form onSubmit={formik.handleSubmit}>
          <div className="register-input-group">
            <label>FULL NAME</label>

            <div className="register-input">
              <FaUser />
              <input
                type="text"
                name="name"
                placeholder="Sarah Connor"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>

            {formik.touched.name && formik.errors.name && (
              <p className="register-error">{formik.errors.name}</p>
            )}
          </div>

          <div className="register-input-group">
            <label>EMAIL ADDRESS</label>

            <div className="register-input">
              <FaEnvelope />
              <input
                type="email"
                name="email"
                placeholder="you@domain.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>

            {formik.touched.email && formik.errors.email && (
              <p className="register-error">{formik.errors.email}</p>
            )}
          </div>

          <div className="register-input-group">
            <label>PASSWORD</label>

            <div className="register-input">
              <FaLock />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="At least 8 characters"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            {formik.touched.password && formik.errors.password && (
              <p className="register-error">{formik.errors.password}</p>
            )}
          </div>

          <div className="register-input-group">
            <label>CONFIRM PASSWORD</label>

            <div className="register-input">
              <FaLock />
              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                placeholder="Repeat your password"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            {formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (
                <p className="register-error">
                  {formik.errors.confirmPassword}
                </p>
              )}
          </div>

          <label className="terms-row">
            <input
              type="checkbox"
              name="agree"
              checked={formik.values.agree}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />

            <span>
              I agree to LinkVault's <a href="#terms">Terms of Service</a> and{" "}
              <a href="#privacy">Privacy Policy</a>
            </span>
          </label>

          {formik.touched.agree && formik.errors.agree && (
            <p className="register-error">{formik.errors.agree}</p>
          )}

          {error && <p className="register-error">{error}</p>}

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? (
              "Creating account..."
            ) : (
              <>
                <FiUserPlus />
                Create Account
              </>
            )}
          </button>
        </form>

        <div className="register-divider">
          <span></span>
          OR SIGN UP WITH
          <span></span>
        </div>

        <div className="social-buttons">
          <button type="button">
            <FaGoogle className="google-icon" />
            Google
          </button>

          <button type="button">
            <FaGithub className="github-icon" />
            GitHub
          </button>
        </div>

        <p className="register-footer">
          Already have an account? <Link to="/login">Sign in →</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
