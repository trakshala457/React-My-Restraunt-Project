import { useState, useEffect } from 'react'
import BeatLoader from 'react-spinners/BeatLoader'
import { v4 as uuidv4 } from 'uuid'

import "./index.css"
import MenuItem from '../MenuItem'
import { useCart } from "../CartProvider/CartProvider"

const apiUrl = "https://dummyjson.com/c/b85e-ff61-4507-8a7d"

const Menu = () => {
    const { addToCart } = useCart()
    const [menuData, setMenuData] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const getMenuItems = async () => {
            const response = await fetch(apiUrl)
            const fetchedData = await response.json()

            const formattedData = fetchedData.menu.map((item) => ({
                ...item,
                id: uuidv4(),
            }))
            // console.log(fetchedData)
            // console.log(formattedData)
            setMenuData(formattedData)
            setIsLoading(false)
        }

        getMenuItems()
    }, [])

    const renderLoader = () => (
        <div className="loading-view-container">
            <BeatLoader />
        </div>
    )
    const renderMenuData = () => {
        return (
            <div className="menu-container">
                <h1 className="menu-title">Our Delicious Menu 🍴</h1>
                <div className="menu-grid">
                    {menuData.map((item) => (
                        <MenuItem key={item.id} item={item} addToCart={addToCart} />
                    ))}
                </div>
            </div>
        )
    }
    return <>{isLoading ? renderLoader() : renderMenuData()}</>
}

export default Menu