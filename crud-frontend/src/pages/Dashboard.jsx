import { useEffect, useState } from 'react';
import { getAllUsers, createUser, updateUser, deleteUser } from '../service/api';
import UserForm from '../components/UserForm';

export default function Dashboard() {
    const [users, setUsers] = useState([]);
    const [editingUser, setEditingUser] = useState(null);
    const [message, setMessage] = useState('');

    // 1. Fetch Users from Database
    const loadUsers = async () => {
        try {
            const res = await getAllUsers();
            setUsers(res.data);
        } catch (err) {
            console.error("Error loading users data:", err);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    // 2. Handle Add / Edit Submit
    const handleFormSubmit = async (formData) => {
        try {
            if (editingUser) {
                await updateUser(editingUser.id, formData);
                setMessage('User updated successfully!');
                setEditingUser(null);
            } else {
                await createUser(formData);
                setMessage('User added successfully!');
            }
            loadUsers();
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            alert(err.response?.data || "Operation failed!");
        }
    };

    // 3. Handle Delete Operations
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                await deleteUser(id);
                setMessage('User deleted successfully!');
                loadUsers();
                setTimeout(() => setMessage(''), 3000);
            } catch (err) {
                console.error("Failed to delete user:", err);
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-12">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl font-extrabold text-slate-800 text-center mb-8 tracking-tight">
                    🚀 MySQL Data Sync Dashboard
                </h1>

                {message && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-md mb-6 text-center max-w-md mx-auto font-medium">
                        {message}
                    </div>
                )}

                {/* Top Section: Input Form */}
                <UserForm 
                    onSubmit={handleFormSubmit} 
                    initialData={editingUser} 
                    clearEdit={() => setEditingUser(null)} 
                />

                {/* Bottom Section: Data View Grid/Table */}
                <div className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-800 text-white uppercase text-sm font-semibold tracking-wider">
                                <th className="p-4">ID</th>
                                <th className="p-4">Username</th>
                                <th className="p-4">Email</th>
                                <th className="p-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.length > 0 ? (
                                users.map((user) => (
                                    <tr key={user.id} className="hover:bg-slate-50 transition font-medium text-slate-700">
                                        <td className="p-4 text-slate-400 font-mono">{user.id}</td>
                                        <td className="p-4">{user.username}</td>
                                        <td className="p-4 text-slate-500">{user.email}</td>
                                        <td className="p-4 flex justify-center gap-3">
                                            <button 
                                                onClick={() => setEditingUser(user)}
                                                className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded text-sm transition"
                                            >
                                                Edit
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(user.id)}
                                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded text-sm transition"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="text-center p-8 text-gray-400 italic">No users found in database. Add some above!</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}