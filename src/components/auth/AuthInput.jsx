
function AuthInput({ label, name, type = "text", placeholder, formik }) {
  return (
    <div className="auth-input-group">
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={formik.values[name]}
        onChange={formik.handleChange}
      />
    </div>
  );
}

export default AuthInput;
