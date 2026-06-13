import { Link } from "react-router-dom";

function Landing() {
  return (
    <div>
      <h1>Welcome to PopX</h1>

      <Link to="/register">
        <button>Create Account</button>
      </Link>

      <br /><br />

      <Link to="/login">
        <button>Already Registered? Login</button>
      </Link>
    </div>
  );
}

export default Landing;