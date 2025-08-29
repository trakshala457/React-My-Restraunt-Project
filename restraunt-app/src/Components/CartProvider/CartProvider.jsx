import { useState, useContext, createContext } from 'react'

// Create the Context object (like making a shared folder)
const CartContext = createContext()

// Create the Provider component that will wrap our app
export const CartProvider = ({ children }) => {
    // This will store all the items added to the cart
    const [cart, setCart] = useState([])

    const addToCart = (item) => {

        // Check if item already exists in the cart
        const existingItem = cart.find((cartItem) => cartItem.id === item.id)

        // If item exists, increase its quantity
        if (existingItem) {
            setCart(
                cart.map((cartItem) =>
                    cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem)
            )
        } else {
            // If item doesn’t exist, add it with quantity = 1
            setCart([...cart, { ...item, quantity: 1 }])
        }
    }

    const removeFromCart = (itemId) => {
        const existingItem = cart.find((cartItem) => cartItem.id === itemId)
        if (!existingItem) return       // exit safely if item not found
        if (existingItem.quantity === 1) {
            // If quantity = 1, remove the item completely
            setCart(cart.filter((cartItem) => cartItem.id !== itemId))
        } else {
            // Otherwise, just decrease the quantity by 1
            setCart(cart.map((cartItem) =>
                cartItem.id === itemId ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem))
        }
    }

    const clearCart = () => {
        setCart([])
    }

    return (
    //  Provide the cart data + functions to all children
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    )

}


//  Custom hook so we don’t repeat useContext everywhere
export const useCart = () => useContext(CartContext)
