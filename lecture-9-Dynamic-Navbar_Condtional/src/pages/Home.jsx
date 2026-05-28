const Home = () => {

  const isPremiumUser = true

  return (
    <div>

      <h1>🏠 Home Page</h1>

      {
        isPremiumUser
        ?
        <h2>🌟 Premium Content</h2>
        :
        <h2>❌ Buy Premium</h2>
      }

    </div>
  )
}

export default Home