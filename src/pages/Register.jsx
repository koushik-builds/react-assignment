import { Link } from "react-router-dom";

function Register() {
  return (
    <div>
      <h1>Create your PopX account</h1>

      <input type="text" placeholder="Full Name" />
      <br /><br />

      <input type="email" placeholder="Email Address" />
      <br /><br />

      <input type="password" placeholder="Password" />
      <br /><br />

      <Link to="/account">
        <button>Create Account</button>
      </Link>
    </div>
  );
}

export default Register;