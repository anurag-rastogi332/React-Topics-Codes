import { useParams } from 'react-router-dom'

const User = () => {

    const params = useParams()
    // const { name } = useParams()

    console.log(params)

    return (
        <div>
            <h1>User Name: {params.name}</h1>

        </div>
    )
}

export default User