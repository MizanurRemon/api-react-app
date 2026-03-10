import {useUsers} from "../hooks/useUsers.js";
import UserCard from "../components/UserCard";


const UserPage = () => {

    const users = useUsers();

    return (
        <div>
            <h1>Users</h1>

            {users.map((user, index) => (
                <UserCard key={index} user={user}/>
            ))}
        </div>
    );
};

export default UserPage;