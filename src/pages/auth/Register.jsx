
import { useState } from "react";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      agree: false,
    },
    onSubmit: () => {
      navigate("/dashboard");
    },
  });

  return (
    <div className="register-page">
      <div className="register-heading">
        <span className="register-badge">✥ Free Vault Account</span>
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
              <span>♙</span>
              <input
                type="text"
                name="name"
                placeholder="Sarah Connor"
                value={formik.values.name}
                onChange={formik.handleChange}
              />
            </div>
          </div>

          <div className="register-input-group">
            <label>EMAIL ADDRESS</label>
            <div className="register-input">
              <span>✉</span>
              <input
                type="email"
                name="email"
                placeholder="you@domain.com"
                value={formik.values.email}
                onChange={formik.handleChange}
              />
            </div>
          </div>

          <div className="register-input-group">
            <label>PASSWORD</label>
            <div className="register-input">
              <span>♙</span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="At least 8 characters"
                value={formik.values.password}
                onChange={formik.handleChange}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "◉" : "◎"}
              </button>
            </div>
          </div>

          <div className="register-input-group">
            <label>CONFIRM PASSWORD</label>
            <div className="register-input">
              <span>♙</span>
              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                placeholder="Repeat your password"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? "◉" : "◎"}
              </button>
            </div>
          </div>

          <label className="terms-row">
            <input
              type="checkbox"
              name="agree"
              checked={formik.values.agree}
              onChange={formik.handleChange}
            />
            <span>
              I agree to LinkVault's <a href="#terms">Terms of Service</a> and{" "}
              <a href="#privacy">Privacy Policy</a>
            </span>
          </label>

          <button type="submit" className="register-submit">
            ♙ &nbsp; Create Account
          </button>
        </form>

        <div className="register-divider">
          <span></span>
          OR SIGN UP WITH
          <span></span>
        </div>

        <div className="social-buttons">
          <button type="button">
            <span className="google-icon">G</span>
            Google
          </button>

          <button type="button">
            <span className="github-icon">◉</span>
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
