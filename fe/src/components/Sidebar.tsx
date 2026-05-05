import React from 'react';
import { FaBullhorn, FaHistory, FaCog, FaSignOutAlt } from 'react-icons/fa';

export default function Sidebar({ activePage = 'dashboard' }) {
    const menuItems = [
        { id: 'dashboard', label: 'Overview', color: 'text-cyan-500' },
        { id: 'pengaduan', label: 'Aduan', icon: <FaBullhorn />, color: 'text-rose-500' },
        { id: 'riwayat', label: 'Riwayat', icon: <FaHistory />, color: 'text-amber-500' },
        { id: 'setting', label: 'Setting', icon: <FaCog />, color: 'text-zinc-500' },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-black text-[#ededed] flex flex-col z-[110]">
            <div className="p-10">
                <p className="font-serif italic text-xl lowercase border-b border-zinc-800 pb-4">Menu</p>
            </div>
            <nav className="flex-1 px-4 space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 group ${activePage === item.id
                            ? 'bg-[#ededed] text-black shadow-lg'
                            : 'hover:bg-zinc-900 text-zinc-500'
                            }`}
                    >
                        <span className={`text-lg ${activePage === item.id ? item.color : 'group-hover:text-[#ededed]'}`}>
                            {item.icon}
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                            {item.label}
                        </span>
                    </button>
                ))}
            </nav>
            <div className="p-8">
                <button className="flex items-center gap-4 px-6 py-4 text-zinc-500 hover:text-rose-400 transition-colors w-full">
                    <FaSignOutAlt />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Logout</span>
                </button>
            </div>
        </aside>
    );
}