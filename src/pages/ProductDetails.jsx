import { useParams } from "react-router-dom"
import products from "../data/products"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useContext(CartContext)

  const product = products.find(p => p.id === Number(id))

  if (!product) return <p>Product not found</p>

  return (
    <div style={{ padding: "30px" }}>
      <h2>{product.name}</h2>
      <img src={product.image} width="300" />
      <p>{product.description}</p>
      <h3>₹{product.price}</h3>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  )
}

export default ProductDetails
