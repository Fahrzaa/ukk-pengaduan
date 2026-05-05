import React from 'react';

export default function HeaderDashboard() {
    return (
        <header className="fixed top-0 right-0 left-64 h-24 bg-[#ededed]/80 backdrop-blur-md border-b border-zinc-200 flex items-center justify-between px-12 z-[100]">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-black flex items-center justify-center">
                    <span className="text-[#ededed] font-bold text-xs">P</span>
                </div>
                <h1 className="text-black text-2xl">
                    <span className="font-serif italic lowercase">pengaduan</span>
                    <span className="font-black uppercase text-[10px] tracking-[0.3em] ml-2 text-zinc-400">cuy</span>
                </h1>
            </div>
            <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-widest leading-none">Fahreza Mandala</p>
                    <span className="text-[9px] text-emerald-500 font-bold uppercase tracking-[0.2em]">Siswa Aktif</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-zinc-300 border-2 border-white shadow-sm overflow-hidden">
                    <img src="https://ui-avatars.com/api/?name=Fahreza+Mandala&background=000&color=fff" alt="avatar" />
                </div>
            </div>
        </header>
    );
}