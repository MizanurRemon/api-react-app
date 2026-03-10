import {useEffect, useState} from "react";
import {getUsers} from "../services/userServices.js";

export const useUsers = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        void fetchUsers();
    }, []);

    const fetchUsers = async () => {
        const data = await  getUsers();
        setUsers(data);
    }

    return users;
}