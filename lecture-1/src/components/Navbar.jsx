import React from 'react'

const Navbar = () => {
    return (
        <nav style={{
            backgroundColor: "black",
            color: "white",
            padding: "20px",
            display: "flex",
            justifyContent: "space-between",
        }}>
            <h1>React Practice</h1>

            <div>
                <a
                    href="#"
                    style={{ color: "white", marginRight: "20px" }}
                >
                    Home
                </a>

                <a
                    href="#"
                    style={{ color: "white", marginRight: "20px" }}
                >
                    About
                </a>

                <a href="#" style={{ color: "white" }}>
                    Contact
                </a>
            </div>
        </nav>
    )
}

export default Navbar
