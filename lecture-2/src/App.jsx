import React from 'react'
import User from './components/user'

function App() {
    return (
        <div
            style={{
                display: "flex",
                gap: "20px",
                flexWrap: "wrap",
                justifyContent: "center",
                marginTop: "50px",
            }}
        >

            <User
                name="Anurag"
                role="Frontend Developer"
                isOnline={true}
                isPremium={true}
            />
            <User
                name="Rahul"
                role="Backend Developer"
                isOnline={false}
                isPremium={false}
            />

            <User
                name="Aman"
                role="UI/UX Designer"
                isOnline={true}
                isPremium={false}
            />

        </div>
    )
}

export default App