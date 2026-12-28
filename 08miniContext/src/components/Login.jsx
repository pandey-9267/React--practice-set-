import { useState, useContext, } from 'react';
import UserContext from '../context/UserContext';

function Login() {

    const [username, setUsername] = useState('')
    const [password, setpassword] = useState('')

    const {setUser} = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({username, password})
    }

    return (
        <div>
            <h2>
                Login
                <input type="Text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder='username' />
                <input type="Text"
                    value={password}
                    onChange={(e) => setpassword(e.target.value)}
                    placeholder='password' />
                <button onClick={handleSubmit}>Submit</button>
            </h2>
        </div>
    )
}

export default Login