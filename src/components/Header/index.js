import './index.css'
import {Link} from 'react-router-dom'

const Header = () => (
  <nav className="nav-container">
    <div className="container">
      <img
        className="nav-img"
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
        alt="website logo"
      />
      <div className="navitem-con">
        <ul className="nav-list">
          <li>
            <Link to="/" className="nav-item">
              Home
            </Link>
          </li>
          <li>
            <Link to="/products" className="nav-item">
              Products
            </Link>
          </li>
          <li>
            <Link to="/cart" className="nav-item">
              Cart
            </Link>
          </li>
        </ul>
        <button type="button" className="nav-button">
          Logout
        </button>
      </div>
    </div>
  </nav>
)

export default Header
