
import { useState } from "react";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiSend } from "react-icons/fi";
import { forgotPassword } from "../../services/authService";

function ForgetPassword() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
    },

    validate: (values) => {
      const errors = {};

      if (!values.email.trim()) {
        errors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        errors.email = "Invalid email address";
      }

      return errors;
    },

    onSubmit: async (values) => {
      try {
        setError("");
        setLoading(true);

        await forgotPassword({
          email: values.email.trim(),
        });

        navigate("/verify-otp", {
          state: {
            email: values.email.trim(),
            flow: "reset",
          },
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Something went wrong. Please try again."
        );
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="forget-page">
      <div className="forget-heading">
        <span className="forget-badge">Password Recovery</span>
        <h1>Reset your password</h1>
        <p>
          Forgot your password? Enter your email address and we will
          <br />
          send you a verification code to reset it.
        </p>
      </div>

      <div className="forget-card">
        <form onSubmit={formik.handleSubmit}>
          <div className="forget-input-group">
            <label htmlFor="email">REGISTERED EMAIL</label>

            <div className="forget-input">
              <FiMail />
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@domain.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>

            {formik.touched.email && formik.errors.email && (
              <p className="auth-error">{formik.errors.email}</p>
            )}
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="forget-submit"
            disabled={loading}
          >
            {loading ? (
              "Sending..."
            ) : (
              <>
                <FiSend /> Send Verification Code
              </>
            )}
          </button>
        </form>

        <p className="forget-back">
          <Link to="/login">← Back to Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export default ForgetPassword;
