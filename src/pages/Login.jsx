import { Link } from "react-router-dom";

function Login() {
  return (
    <div>
      <h1>Signin to your PopX account</h1>

      <input type="email" placeholder="Email Address" />
      <br /><br />

      <input type="password" placeholder="Password" />
      <br /><br />

      <Link to="/account">
        <button>Login</button>
      </Link>
    </div>
  );
}

export default Login;