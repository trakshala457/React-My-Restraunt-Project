import "./index.css"
import { useCart } from "../CartProvider/CartProvider"

const MenuItem = ({ item }) => {
  const { cart, addToCart, removeFromCart } = useCart()

  const cartItem = cart.find((cartItem) => cartItem.id === item.id)

  return (
    <div className="menu-item-card">
      <img
        src={item.image}
        alt={item.title}
        className="menu-item-image"
      />
      <div className="menu-item-content">
        <h2 className="menu-item-title">{item.name}</h2>
        <p className="menu-item-description">{item.description}</p>
        <p className="menu-item-price">₹{item.price}</p>
      </div>
      {cartItem ? (
        <div className="quantity-controls">
          <button onClick={() => removeFromCart(item)}>-</button>
          <span>{cartItem.quantity}</span>
          <button onClick={() => addToCart(item)}>+</button>
        </div>
      ) :
        (
          <button onClick={() => addToCart(item)}>Add to Cart</button>
        )}
    </div>
  )

}

export default MenuItem