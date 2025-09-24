import { useState } from "react";

function Regex() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const passwordRegex = /^[A-Za-z]{8,}$/;

    if (!password.trim()) {
      setError("This field is required");
      setSubmitted(false);
    } else if (!passwordRegex.test(password.trim())) {
      setError(
        "Password must have at least 1 uppercase, 3 special characters, 2 numbers, 8 characters total, and no spaces"
      );
    } else {
      setError("");
      setSubmitted(true);
    }
  };

  const DisplayMessage = () => {
    if (error) return <p className="text text-danger"> {error}</p>;
    if (submitted) return <p className="text text-success"> {"Strong"}</p>;
    return null;
  };

  return (
    <form onSubmit={handleSubmit}>
      <DisplayMessage />
      <label>Password:</label>
      <input
        type="password"
        value={password}
        className="form-control"
        onChange={(e) => {
          setPassword(e.target.value);
        }}
      />
      <br />

      <button type="submit" className="btn btn-success">
        {" "}
        Submit{" "}
      </button>
    </form>
  );
}

export default Regex;
