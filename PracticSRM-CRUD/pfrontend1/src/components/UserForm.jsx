import React, { useState, useEffect } from 'react';
import { createUser, getAllUsers, updateUser, deleteUser } from '../services/api';

function UserForm() {
    // 1. States (Ek form ke liye, ek table ke liye, aur ek edit pakadne ke liye)
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [users, setUsers] = useState([]);
    const [editingId, setEditingId] = useState(null); // Kis user ko edit kar rahe hain uski ID

    // 2. READ: Database se saare users lekar aao
    const fetchUsers = async () => {
        try {
            const res = await getAllUsers();
            setUsers(res.data);
            console.log("User data : " , res)
        } catch (err) {
            console.error("Data nahi mila", err);
        }
    };

    // Page load hote hi users dikhao
    useEffect(() => {
        fetchUsers();
    }, []);

    // 3. Inputs ke badalne par state update karo
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 4. CREATE aur UPDATE ka ek hi simple logic
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                // Agar editingId hai toh UPDATE api chalao
                await updateUser(editingId, formData);
                alert("User update ho gaya!");
                setEditingId(null); // Edit mode khatam
            } else {
                // Agar editingId nahi hai toh CREATE api chalao
                await createUser(formData);
                alert("User ban gaya!");
            }
            setFormData({ username: '', email: '', password: '' }); // Form khali karo
            fetchUsers(); // Table ko refresh karo
        } catch (error) {
            alert("Kuch gadbad hui!");
        }
    };
const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
        try {
            // 1. Backend ko delete request bhejo
            await deleteUser(id);
            alert('User deleted successfully!');
            
            // 2. Database se refresh karne se pehle frontend list se turant hata do
            setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
            
            // 3. Naya data fetch kar lo background me
            fetchUsers();
        } catch (err) {
            console.error("Failed to delete user:", err);
            alert("Delete failed! Console check karein.");
        }
    }
};

    // 6. EDIT CLICK: Jab koi table me Edit dabaye
    const handleEditClick = (user) => {
        setEditingId(user.id); // ID yaad rakho
        setFormData({ username: user.username, email: user.email, password: '' }); // Form me data bharo
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
            {/* --- FORM SECTION --- */}
            <h2>{editingId ? "📝 Edit User" : "➕ Create User"}</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name='username' value={formData.username} onChange={handleChange} placeholder='Name' required /><br/><br/>
                <input type="email" name='email' value={formData.email} onChange={handleChange} placeholder='Email' required /><br/><br/>
                <input type="password" name='password' value={formData.password} onChange={handleChange} placeholder='Password' required={!editingId} /><br/><br/>
                
                <button type="submit">{editingId ? "Update" : "Submit"}</button>
                {editingId && <button type="button" onClick={() => { setEditingId(null);
                     setFormData({ username: '', email: '', password: '' }); }} style={{ marginLeft: '10px' }}>Cancel</button>}
            </form>

            <br/><hr/><br/>

            {/* --- TABLE SECTION (READ, UPDATE, DELETE triggers) --- */}
            <h2>📋 User List</h2>
            <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ backgroundColor: '#eee' }}>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.username}</td>
                            <td>{user.email}</td>
                            <td>
                                <button onClick={() => handleEditClick(user)} style={{ backgroundColor: 'orange', marginRight: '5px' }}>Edit</button>
                                <button onClick={() => handleDelete(user.id)} style={{ backgroundColor: 'red', color: 'white' }}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default UserForm;