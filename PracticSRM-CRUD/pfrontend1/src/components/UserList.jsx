import React, { useEffect, useState } from 'react';
import { getAllUsers, deleteUser } from '../services/api';

function UserList({ onEditClick }) {
    const [users, setUsers] = useState([]);

    // 1. READ: Saare users ko database se fetch karne ke liye
    const fetchUsers = async () => {
        try {
            const response = await getAllUsers();
            setUsers(response.data); // response.data me users ki array hoti hai
        } catch (error) {
            console.error("Error fetching users:", error);
            alert("Failed to load users");
        }
    };

    // Component load hote hi users fetch karo
    useEffect(() => {
        fetchUsers();
    }, []);

    // 2. DELETE: User ko delete karne ke liye
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                await deleteUser(id);
                alert("User deleted successfully!");
                fetchUsers(); // Delete karne ke baad list ko refresh karo
            } catch (error) {
                console.error("Error deleting user:", error);
                alert("Delete failed");
            }
        }
    };

    return (
        <div>
            <h2>User List (Total: {users.length})</h2>
            <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                        <th>ID</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.length > 0 ? (
                        users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>
                                    {/* Edit button par click karne se data parent me jayega */}
                                    <button onClick={() => onEditClick(user)} style={{ marginRight: '10px', backgroundColor: 'orange' }}>
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(user.id)} style={{ backgroundColor: 'red', color: 'white' }}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" style={{ textAlign: 'center' }}>No users found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default UserList;