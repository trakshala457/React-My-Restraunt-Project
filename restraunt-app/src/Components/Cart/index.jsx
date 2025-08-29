import { useCart } from "../CartProvider/CartProvider"

const Cart = () => {
  const { cart, addToCart, removeFromCart, cleanCart } = useCart()

  // calculate total price
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your Cart is Empty 🛒</h2>
        <p>Go add some tasty items from the menu!</p>
      </div>
    )
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">Your Cart 🛍️</h1>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.title} className="cart-item-image" />
          <div className="cart-item-details">
            <h3>{item.title}</h3>
            <p>₹{item.price}</p>
            <div className="cart-quantity-controls">
              <button onClick={() => removeFromCart(item.id)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => addToCart(item)}>+</button>
            </div>
          </div>
          <p className="cart-item-subtotal">₹{item.price * item.quantity}</p>
        </div>
      ))}

      <div className="cart-footer">
        <h2>Total: ₹{total}</h2>
        <button className="clear-btn" onClick={()=>cleanCart}>
          Clear Cart
        </button>
        <button className="checkout-btn">Checkout</button>
      </div>
    </div>
  )
}

export default Cart
