import { useParams } from "react-router-dom"
import products from "../data/products"
import ProductCard from "../components/ProductCard"
import "../styles/home.css"

function Category() {
  const { name } = useParams()

  const filteredProducts = products.filter(
    (p) => p.category === name
  )

  return (
    <div className="home">
      <h2>{name.toUpperCase()} Products</h2>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Category
