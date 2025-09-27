import Header from '../Header'

import './index.css'

const Cart = () => (
  <div>
    <Header />
    <div className="cart-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-cart-icon.png"
        alt="not cart"
        className="cart-img"
      />
    </div>
  </div>
)

export default Cart
