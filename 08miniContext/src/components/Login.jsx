import { useState, useContext, } from 'react';
import UserContext from '../context/UserContext';
import { useNavigate } from 'react-router-dom'

function Login() {

    const [username, setUsername] = useState('')
    const [password, setpassword] = useState('')
    const navigate = useNavigate()
    ////////////////////////////////////////////
    const [userID, setUserId] = useState("")

    const { setUser } = useContext(UserContext)


    const handleSubmit = (e) => {
        e.preventDefault()
                                       ////
        setUser({ username, password, userID })
        /////////////////////////////////////
        /////////////////////
        navigate('/profile')
    }

    return (
        <div>
            <h2>
                Login
            </h2>
            <input type="Text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder='username' />
            <input type="Text"
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                placeholder='password' />
            {/* //////////////////////////////////////// */}
            <input type="Text"
                value={userID}
                onChange={(e) => setUserId(e.target.value)}
                placeholder='userId' />
            <button onClick={handleSubmit}>Submit</button>

        </div>
    )
}

export default Login