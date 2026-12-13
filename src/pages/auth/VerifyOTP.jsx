
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { verifyOTP, resendOTP } from "../../services/authService";

function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";
  const flow = location.state?.flow || "signup";

  const attemptsKey = `otpAttempts_${email}`;
  const blockedKey = `otpBlockedUntil_${email}`;

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const [attempts, setAttempts] = useState(
    () => Number(localStorage.getItem(attemptsKey)) || 0
  );

  const [blockedUntil, setBlockedUntil] = useState(
    () => Number(localStorage.getItem(blockedKey)) || 0
  );

 const [currentTime, setCurrentTime] = useState(() => Date.now());
  useEffect(() => {
    if (!blockedUntil) return;

    const timer = setInterval(() => {
      const now = Date.now();
      setCurrentTime(now);

      if (now >= blockedUntil) {
        clearInterval(timer);
        setBlockedUntil(0);
        localStorage.removeItem(blockedKey);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [blockedUntil, blockedKey]);

  const blocked = blockedUntil > currentTime;

  const remainingSeconds = Math.max(
    0,
    Math.ceil((blockedUntil - currentTime) / 1000)
  );

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  const formik = useFormik({
    initialValues: {
      otp: "",
    },

    validate: (values) => {
      const errors = {};

      if (!values.otp) {
        errors.otp = "Verification code is required";
      } else if (!/^\d{4}$/.test(values.otp)) {
        errors.otp = "Code must contain exactly 4 digits";
      }

      return errors;
    },

    onSubmit: async (values) => {
      try {
        setError("");
        setSuccess("");
        setLoading(true);

        if (flow === "reset") {
          navigate("/reset-password", {
            state: {
              email,
              otp: values.otp,
            },
          });
        } else {
          await verifyOTP({
            email,
            otp: values.otp,
          });

          localStorage.removeItem(attemptsKey);
          localStorage.removeItem(blockedKey);

          navigate("/login");
        }
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Invalid verification code. Please try again."
        );
      } finally {
        setLoading(false);
      }
    },
  });

  const handleResend = async () => {
    if (attempts >= 5 || blocked || resendLoading) return;

    try {
      setError("");
      setSuccess("");
      setResendLoading(true);

      const response = await resendOTP({ email });

      const newAttempts = attempts + 1;

      setAttempts(newAttempts);
      localStorage.setItem(attemptsKey, String(newAttempts));

      const remaining =
        response.data?.remainingAttempts ??
        response.data?.remainingAttemptsCount ??
        response.data?.attemptsRemaining ??
        5 - newAttempts;

      setSuccess(
        `A new verification code has been sent. ${remaining} attempts remaining.`
      );
    } catch (err) {
      const status = err.response?.status;

      setError(
        err.response?.data?.message ||
          "Could not resend the code. Please try again."
      );

      if (status === 429) {
        const blockTime = Date.now() + 60 * 60 * 1000;

        setBlockedUntil(blockTime);
        localStorage.setItem(blockedKey, String(blockTime));
      }
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="auth-flow-page">
      <div className="auth-flow-heading">
        <span className="auth-flow-badge">Email Verification</span>
        <h1>Verify Your Email</h1>
        <p>
          Enter the 4-digit verification code sent to
          <br />
          <strong>{email}</strong>
        </p>
      </div>

      <div className="auth-flow-card">
        <form onSubmit={formik.handleSubmit}>
          <div className="auth-flow-input-group">
            <label htmlFor="otp">VERIFICATION CODE</label>

            <input
              id="otp"
              type="text"
              name="otp"
              placeholder="Enter 4-digit code"
              maxLength={4}
              inputMode="numeric"
              value={formik.values.otp}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                formik.setFieldValue("otp", value);
              }}
              onBlur={formik.handleBlur}
              disabled={!email}
            />

            {formik.touched.otp && formik.errors.otp && (
              <p className="auth-error">{formik.errors.otp}</p>
            )}
          </div>

          {error && <p className="auth-error">{error}</p>}
          {success && <p className="auth-success">{success}</p>}

          <button
            type="submit"
            className="auth-flow-submit"
            disabled={loading || !email}
          >
            {loading ? "Verifying..." : "Verify Code →"}
          </button>
        </form>

        <div className="auth-flow-resend">
          Didn't receive the code?{" "}

          <button
            type="button"
            onClick={handleResend}
            disabled={
              resendLoading ||
              !email ||
              attempts >= 5 ||
              blocked
            }
          >
            {resendLoading
              ? "Sending..."
              : blocked
                ? "Resend unavailable"
                : attempts >= 5
                  ? "Maximum attempts reached"
                  : "Resend Code"}
          </button>

          {blocked && (
            <p className="auth-error">
              Try again after {minutes}m {seconds}s.
            </p>
          )}

          {!blocked && attempts >= 5 && (
            <p className="auth-error">
              You have used all 5 resend attempts.
            </p>
          )}
        </div>

        <p className="auth-flow-back">
          <Link to={flow === "reset" ? "/forget-password" : "/register"}>
            ← Go Back
          </Link>
        </p>
      </div>
    </div>
  );
}

export default VerifyOTP;
