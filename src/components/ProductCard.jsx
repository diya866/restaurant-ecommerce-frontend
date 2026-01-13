import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { Link } from "react-router-dom"
import "./ProductCard.css"

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext)

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <img src={product.image} alt={product.name} />
        <h3>{product.name}</h3>
      </Link>

      <p className="price">₹{product.price}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
