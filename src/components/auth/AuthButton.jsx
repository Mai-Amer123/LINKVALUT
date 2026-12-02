
function AuthButton({ children, type = "submit" }) {
  return (
    <button type={type} className="auth-button">
      {children}
    </button>
  );
}

export default AuthButton;
