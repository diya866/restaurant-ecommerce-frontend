import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { useNavigate } from "react-router-dom"
import "../styles/cart.css"

function Cart() {
  const { cartItems } = useContext(CartContext)
  const navigate = useNavigate()

  return (
    <div className="cart-item">
      <h2>Your Cart</h2>

      {cartItems.length === 0 && <p>Cart is empty</p>}

      {cartItems.map((item, i) => (
        <div key={i} className="cart-item">
          <span>{item.name}</span>
          <span>₹{item.price}</span>
        </div>
      ))}

      {cartItems.length > 0 && (
        <button onClick={() => navigate("/checkout")}>
          Proceed to Buy
        </button>
      )}
    </div>
  )
}

export default Cart
