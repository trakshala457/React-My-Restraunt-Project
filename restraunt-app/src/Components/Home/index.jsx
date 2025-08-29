import {Link} from "react-router-dom"

const Home = () => {
    return (
         <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">Welcome to Spice & Savor</h1>
        <p className="hero-tagline">
          Experience the taste of tradition with a modern twist 🍽️
        </p>
        <Link to="/menu"><button className="menu-btn">Explore Menu</button></Link>
      </div>
    </div>
    )
}


export default Home