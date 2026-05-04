"use client"
import React, { useState } from 'react'


export default function ToggleDark() {
    const [isActive, setIsActive] = useState(false)

    return (
        <div className="flex flex-col items-center justify-center gap-6 p-10 bg-black min-h-[200px] rounded-xl">
            {/* Label Status dengan Glow Effect */}
            <span className={`text-xs font-mono tracking-[0.2em] uppercase transition-all duration-500 ${isActive ? 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]' : 'text-gray-600'
                }`}>
                {isActive ? 'System Active' : 'System Standby'}
            </span>

            {/* Track Toggle (Dibuat lebih panjang/lebar) */}
            <div
                onClick={() => setIsActive(!isActive)}
                className={`
          relative w-24 h-10 flex items-center rounded-full p-1.5 cursor-pointer 
          border-2 transition-all duration-500 ease-in-out
          ${isActive
                        ? 'bg-cyan-950 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                        : 'bg-zinc-900 border-zinc-700'}
        `}
            >
                {/* Bulatan (Thumb) dengan gradasi dark */}
                <div
                    className={`
            w-7 h-7 rounded-full shadow-lg transform transition-all duration-500 cubic-bezier(0.68, -0.55, 0.27, 1.55)
            ${isActive
                            ? 'translate-x-14 bg-cyan-400 shadow-[0_0_10px_#22d3ee]'
                            : 'translate-x-0 bg-zinc-600'}
          `}
                >
                    {/* Detail kecil di dalam bulatan biar makin pro */}
                    <div className={`absolute inset-1 rounded-full border-t border-white/30`}></div>
                </div>
            </div>

            {/* Info Tambahan */}
            <p className="text-zinc-500 text-[10px] italic">Deep Dark Theme v1.0</p>
        </div>
    )
}