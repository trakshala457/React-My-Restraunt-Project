import { Link } from "react-router-dom"
import { useCart } from "../CartProvider/CartProvider"

import "./index.css"

const Navbar = () => {
    const { cart } = useCart()

    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
    return (
        <nav className="nav-header">
            <h1 className="restraunt-title">My Restraunt</h1>
            <ul className="nav-menu">
                <li>
                    <Link className="nav-link" to="/">Home</Link>
                </li>
                <li>
                    <Link className="nav-link" to="/menu">Menu</Link>
                </li>
                <li><Link to="/cart">
                    Cart 🛒 {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </Link></li>
                <li>
                    <Link className="nav-link" to="/about">About</Link>
                </li>
                <li>
                    <Link className="nav-link" to="/contact">Contact</Link>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar