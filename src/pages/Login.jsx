import { Link } from "react-router-dom"
import "../styles/auth.css"

function Login() {
  return (
    <div className="auth">
      <h2>Login</h2>

      <form>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />

        <button>Login</button>
      </form>

      <p>
        New user? <Link to="/register">Register here</Link>
      </p>
    </div>
  )
}

export default Login
