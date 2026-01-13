import products from "../data/products"
import ProductCard from "../components/ProductCard"
import "../styles/home.css"

function Home() {
  return (
    <div className="home">
      <h2>Products</h2>

      <div className="product-grid">
        {products.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}

export default Home


