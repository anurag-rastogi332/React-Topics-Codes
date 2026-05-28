import { useLocation } from 'react-router-dom'

const About = () => {

  const location = useLocation()

  console.log(location)

  return (
    <div>
      <h1>About Page</h1>

      <h2>Current Path: {location.pathname}</h2>
    </div>
  )
}

export default About