import { Link } from "react-router-dom"
import "./Header.css"

function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">MyStore</Link>

      <nav>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/category/fastfood">Fast Food</Link>
          <Link to="/category/italian">Italian</Link>
          <Link to="/category/dessert">Dessert</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/login">Login</Link>
        </nav>

</nav>

    </header>
  )
}

export default Header
