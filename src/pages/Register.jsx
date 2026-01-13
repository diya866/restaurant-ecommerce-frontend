import { Link } from "react-router-dom"
import "../styles/auth.css"

function Register() {
  return (
    <div className="auth">
      <h2>Register</h2>

      <form>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />

        <button>Create Account</button>
      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}

export default Register
