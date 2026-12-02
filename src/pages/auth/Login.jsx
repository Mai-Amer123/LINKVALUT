
import { useState } from "react";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      remember: false,
    },
    onSubmit: () => {
      navigate("/dashboard");
    },
  });

  return (
    <div className="login-page">
      <div className="login-heading">
        <span className="login-badge">✥ Secure Sign In</span>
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
              <span>✉</span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
              />
            </div>
          </div>

          <div className="login-field">
            <div className="login-label-row">
              <label>PASSWORD</label>
              <Link to="/forget-password">Forgot password?</Link>
            </div>

            <div className="login-input">
              <span>♙</span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formik.values.password}
                onChange={formik.handleChange}
              />
              <button
                type="button"
                className="login-eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "◉" : "◎"}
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

          <button type="submit" className="login-submit">
            ↪ &nbsp; Sign In
          </button>
        </form>

        <div className="login-divider">
          <span></span>
          OR CONTINUE WITH
          <span></span>
        </div>

        <div className="login-social">
          <button type="button">
            <strong className="google-letter">G</strong>
            Google
          </button>

          <button type="button">
            <strong>◉</strong>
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
