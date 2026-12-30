import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import UserContext from '../context/UserContext'

function Profile() {
    const { user } = useContext(UserContext)
    ///////////////////////
    const navigate = useNavigate()

    if (!user) {
        return (
            <div>
                <h2>Please Login First</h2>
                {/* ////////////////////// */}
                <button onClick={() => navigate('/')}>
                    Go to Login
                </button>
            </div>
        )
    }

    return (
        <div>
            <h2>Welcome {user.username}</h2>
            <p>This is your User ID: {user.userID}</p>
          {/* ///////////////////////////////// */}
            <button onClick={() => navigate('/')}>
                Logout
            </button>
        </div>
    )
}

export default Profile