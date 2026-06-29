import { useState } from 'react';

export default function Navbar() {
    const [refreshTime, setRefreshTime] = useState(new Date().toLocaleTimeString());

    const triggerRefresh = () => {
        setRefreshTime(new Date().toLocaleTimeString());
        window.location.reload(); // Simple state reload placeholder
    };

    return (
        <nav className="bg-slate-900 text-white shadow-lg border-b border-slate-800 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    
                    {/* Left Section: Branding/Logo */}
                    <div className="flex items-center gap-2">
                        <div className="bg-cyan-500 text-slate-900 p-2 rounded-lg font-black text-xl tracking-wider shadow-md">
                            DB
                        </div>
                        <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                            DataSync CRUD
                        </span>
                    </div>

                    {/* Middle Section: Navigation Links (Status Info) */}
                    <div className="hidden md:flex items-center space-x-4">
                        <span className="text-xs bg-slate-800 text-slate-400 px-3 py-1.5 rounded-full border border-slate-700 font-mono flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            Backend Connected: Port 8080
                        </span>
                    </div>

                    {/* Right Section: System Actions */}
                    <div className="flex items-center gap-4">
                        <div className="hidden sm:block text-right">
                            <p className="text-xs text-slate-400 font-medium">Last Sync</p>
                            <p className="text-sm text-cyan-400 font-mono font-semibold">{refreshTime}</p>
                        </div>
                        <button 
                            onClick={triggerRefresh}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white px-4 py-2 rounded-md text-sm font-medium border border-slate-700 transition active:scale-95"
                        >
                            🔄 Sync Data
                        </button>
                    </div>

                </div>
            </div>
        </nav>
    );
}