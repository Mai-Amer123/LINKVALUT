
import { useState } from "react";
import { useFormik } from "formik";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { resetPassword } from "../../services/authService";

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";
  const otp = location.state?.otp || "";

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmNewPassword: "",
    },

    validate: (values) => {
      const errors = {};

      if (!values.newPassword) {
        errors.newPassword = "Password is required";
      } else if (!passwordRegex.test(values.newPassword)) {
        errors.newPassword =
          "Password must contain 8+ characters, uppercase, lowercase, number and special character.";
      }

      if (!values.confirmNewPassword) {
        errors.confirmNewPassword = "Please confirm your password";
      } else if (values.confirmNewPassword !== values.newPassword) {
        errors.confirmNewPassword = "Passwords do not match";
      }

      return errors;
    },

    onSubmit: async (values) => {
      try {
        setError("");
        setLoading(true);

        await resetPassword({
          email,
          otp,
          newPassword: values.newPassword,
          confirmNewPassword: values.confirmNewPassword,
        });

        navigate("/login", {
          state: { message: "Password reset successfully. Please sign in." },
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
    <div className="auth-flow-page">
      <div className="auth-flow-heading">
        <span className="auth-flow-badge">Password Recovery</span>
        <h1>Create New Password</h1>
        <p>Enter your new password below.</p>
      </div>

      <div className="auth-flow-card">
        {!email || !otp ? (
          <>
            <p className="auth-error">
              Verification information is missing. Please start again.
            </p>

            <p className="auth-flow-back">
              <Link to="/forget-password">
                Go to Forgot Password
              </Link>
            </p>
          </>
        ) : (
          <form onSubmit={formik.handleSubmit}>
            <div className="auth-flow-input-group">
              <label htmlFor="newPassword">NEW PASSWORD</label>

              <div className="reset-password-input">
                <FiLock />

                <input
                  id="newPassword"
                  type={showPassword ? "text" : "password"}
                  name="newPassword"
                  placeholder="Enter new password"
                  value={formik.values.newPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              {formik.touched.newPassword &&
                formik.errors.newPassword && (
                  <p className="auth-error">
                    {formik.errors.newPassword}
                  </p>
                )}
            </div>

            <div className="auth-flow-input-group">
              <label htmlFor="confirmNewPassword">
                CONFIRM NEW PASSWORD
              </label>

              <div className="reset-password-input">
                <FiLock />

                <input
                  id="confirmNewPassword"
                  type={showConfirm ? "text" : "password"}
                  name="confirmNewPassword"
                  placeholder="Confirm new password"
                  value={formik.values.confirmNewPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              {formik.touched.confirmNewPassword &&
                formik.errors.confirmNewPassword && (
                  <p className="auth-error">
                    {formik.errors.confirmNewPassword}
                  </p>
                )}
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button
              type="submit"
              className="auth-flow-submit"
              disabled={loading || !formik.isValid || !formik.dirty}
            >
              {loading ? "Updating..." : "Reset Password →"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;
