import { useNavigate } from "react-router-dom"
import "../styles/checkout.css"

function Checkout() {
  const navigate = useNavigate()

  const submitHandler = (e) => {
    e.preventDefault()
    navigate("/success")
  }

  return (
    <div className="checkout">
      <h2>Delivery Details</h2>

      <form onSubmit={submitHandler}>
        <input placeholder="Address" required />
        <input placeholder="Phone Number" required />
        <button>Place Order</button>
      </form>
    </div>
  )
}

export default Checkout
