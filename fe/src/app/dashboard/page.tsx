import React from 'react'
import { FaPlus, FaClock, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa'
import HeaderDashboard from '@/components/HeaderDashboard'
import Sidebar from '@/components/Sidebar'

export default function DashboardPage() {
    const stats = [
        { label: 'Total Aduan', count: 12, icon: <FaExclamationCircle className="text-zinc-400" /> },
        { label: 'Proses', count: 5, icon: <FaClock className="text-amber-500" /> },
        { label: 'Selesai', count: 7, icon: <FaCheckCircle className="text-emerald-500" /> },
    ]

    return (
        <div className="bg-[#ededed] min-h-screen text-black flex">
            <Sidebar activePage='dashboard' />
            <div className="flex-1 ml-64 flex flex-col">
                <HeaderDashboard />
                <main className="pt-32 px-8 md:px-16 pb-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <h1 className="font-serif italic text-6xl lowercase leading-none">Dashboard</h1>
                            <p className="text-zinc-500 text-[10px] tracking-[0.5em] uppercase mt-3 font-bold">Selamat Datang, Fahreza</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {stats.map((stat, index) => (
                            <div key={index} className="bg-white p-8 rounded-[2rem] border border-white flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-2">{stat.label}</p>
                                    <h3 className="text-4xl font-black">{stat.count}</h3>
                                </div>
                                <div className="text-3xl opacity-30">{stat.icon}</div>
                            </div>
                        ))}
                    </div>
                    <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-10 border border-white shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="font-serif italic text-2xl lowercase">Laporan Terbaru</h2>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 underline cursor-pointer">Lihat Semua</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-separate border-spacing-y-4">
                                <thead>
                                    <tr className="text-[10px] uppercase tracking-[0.4em] text-zinc-400">
                                        <th className="pb-2 pl-6">Judul Aduan</th>
                                        <th className="pb-2">Kategori</th>
                                        <th className="pb-2">Status</th>
                                        <th className="pb-2 text-right pr-6">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="bg-[#ededed]/40 hover:bg-white transition-all duration-300 group cursor-pointer shadow-sm hover:shadow-md">
                                        <td className="py-5 pl-6 rounded-l-[1.5rem] font-bold text-sm">Fasilitas Kelas Rusak</td>
                                        <td className="py-5 text-sm text-zinc-500 font-medium tracking-tight">Sarana Prasarana</td>
                                        <td className="py-5">
                                            <span className="bg-amber-100 text-amber-700 text-[9px] font-black uppercase px-4 py-1.5 rounded-full tracking-widest">
                                                Proses
                                            </span>
                                        </td>
                                        <td className="py-5 pr-6 text-right rounded-r-[1.5rem]">
                                            <button className="text-[10px] font-black uppercase tracking-widest text-black border-b-2 border-black opacity-0 group-hover:opacity-100 transition-all">Detail</button>
                                        </td>
                                    </tr>
                                    <tr className="bg-[#ededed]/40 hover:bg-white transition-all duration-300 group cursor-pointer shadow-sm hover:shadow-md">
                                        <td className="py-5 pl-6 rounded-l-[1.5rem] font-bold text-sm">Kebersihan Kantin</td>
                                        <td className="py-5 text-sm text-zinc-500 font-medium tracking-tight">Lingkungan</td>
                                        <td className="py-5">
                                            <span className="bg-emerald-100 text-emerald-700 text-[9px] font-black uppercase px-4 py-1.5 rounded-full tracking-widest">
                                                Selesai
                                            </span>
                                        </td>
                                        <td className="py-5 pr-6 text-right rounded-r-[1.5rem]">
                                            <button className="text-[10px] font-black uppercase tracking-widest text-black border-b-2 border-black opacity-0 group-hover:opacity-100 transition-all">Detail</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}