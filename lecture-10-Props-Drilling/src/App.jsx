import React from 'react'
import Parent from './components/Parent'
import { UserContext } from './context/UserContext'

const App = () => {
    const name = "Anurag Rastogi"

    return (
        <div>

            <UserContext.Provider value={name}>

                <h1>App Component</h1>

                <Parent />

            </UserContext.Provider>

        </div>
    )
}

export default App