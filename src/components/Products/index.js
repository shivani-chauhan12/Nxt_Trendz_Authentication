import Header from '../Header'
import './index.css'

const Products = () => (
  <div>
    <Header />
    <div className="product-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-products-icon.png"
        alt="not products"
        className="product-img"
      />
    </div>
  </div>
)

export default Products
