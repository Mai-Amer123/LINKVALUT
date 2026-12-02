
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";

function ForgetPassword() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    onSubmit: (values) => {
      console.log(values);
      navigate("/verify-otp");
    },
  });

  return (
    <div className="forget-page">
      <div className="forget-heading">
        <span className="forget-badge">⚿ Password Recovery</span>

        <h1>Reset your password</h1>

        <p>
          Forgot your password? Enter your email address and we will
          <br />
          send you a 6-digit verification code to reset it.
        </p>
      </div>

      <div className="forget-card">
        <form onSubmit={formik.handleSubmit}>
          <div className="forget-input-group">
            <label htmlFor="email">REGISTERED EMAIL</label>

            <div className="forget-input">
              <span>✉</span>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@domain.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="forget-submit">
            ➤ &nbsp; Send Verification Code &nbsp; →
          </button>
        </form>

        <p className="forget-back">
          <Link to="/login">← &nbsp; Back to Sign In</Link>
        </p>
      </div>
    </div>
  );
}

export default ForgetPassword;
