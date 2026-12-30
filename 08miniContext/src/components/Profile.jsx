import { useContext } from 'react'
import UserContext from '../context/UserContext'


function Profile() {

    const { user } = useContext(UserContext)


    if (!user) return <div>please login</div>


    return <div> welcome {user.username} 
    {/* ///////////////////////////// */}
    <div> Your userId {user.userID} </div>
    </div>
    

}

export default Profile