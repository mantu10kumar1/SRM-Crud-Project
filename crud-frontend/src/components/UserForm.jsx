import { useState, useEffect } from 'react';

export default function UserForm({ onSubmit, initialData, clearEdit }) {
    const [user, setUser] = useState({ username: '', email: '', password: '' });

    useEffect(() => {
        if (initialData) {
            setUser({ username: initialData.username, email: initialData.email, password: '' });
        } else {
            setUser({ username: '', email: '', password: '' });
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(user);
        setUser({ username: '', email: '', password: '' });
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto mb-8 border border-gray-100">
            <h2 className="text-xl font-bold mb-4 text-slate-800">
                {initialData ? '📝 Edit User Details' : '➕ Add New User'}
            </h2>
            
            <div className="space-y-4">
                <input 
                    type="text" 
                    placeholder="Username" 
                    className="w-full p-2.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    value={user.username}
                    onChange={e => setUser({ ...user, username: e.target.value })}
                    required 
                />
                <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="w-full p-2.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    value={user.email}
                    onChange={e => setUser({ ...user, email: e.target.value })}
                    required 
                />
                <input 
                    type="password" 
                    placeholder={initialData ? "New Password (Optional)" : "Password"} 
                    className="w-full p-2.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    value={user.password}
                    onChange={e => setUser({ ...user, password: e.target.value })}
                    required={!initialData} 
                />
                
                <div className="flex gap-2 pt-2">
                    <button type="submit" className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold p-2.5 rounded-md transition shadow-sm">
                        {initialData ? 'Update User' : 'Save User'}
                    </button>
                    {initialData && (
                        <button type="button" onClick={clearEdit} className="bg-gray-400 hover:bg-gray-500 text-white font-semibold p-2.5 rounded-md transition">
                            Cancel
                        </button>
                    )}
                </div>
            </div>
        </form>
    );
}