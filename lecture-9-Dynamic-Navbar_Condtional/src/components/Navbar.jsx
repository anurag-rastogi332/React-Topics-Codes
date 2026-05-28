
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {

    const handleAuth = () => {

        setIsLoggedIn(!isLoggedIn)
    }

    return (
        <nav style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px",
            backgroundColor: "#111",
            color: "white",
        }}>
            <h2>React App</h2>

            <div style={{
                display: "flex",
                gap: "20px",
            }}>
                <Link to="/">Home</Link>

                <Link to="/about">About</Link>

                <Link to="/contact">Contact</Link>
            </div>

            {


                isLoggedIn
                    ?
                    <>
                        <h3>👤 Anurag</h3>

                        <button onClick={handleAuth}>
                            Logout
                        </button>
                    </>
                    :
                    <button onClick={handleAuth}>
                        Login
                    </button>



            }

        </nav>
    )
}

export default Navbar