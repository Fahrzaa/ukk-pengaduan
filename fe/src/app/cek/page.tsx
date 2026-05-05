"use client"
import React, { useState } from 'react'
import { api } from '@/api/api'
import HeaderMain from '@/components/HeaderMain'
import {
    FaKey, FaSearch, FaTimesCircle, FaCheckCircle,
    FaUser, FaIdCard, FaPhoneAlt, FaBullhorn,
    FaInfoCircle, FaTimes
} from 'react-icons/fa'

export default function CekLaporanPage() {
    const [tokenInput, setTokenInput] = useState("")
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(null)
    const [status, setStatus] = useState(null)
    const [isOpen, setIsOpen] = useState(false)

    const handleCheck = async (e: any) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await api.post("/cekdata", { token: tokenInput })
            if (res.status === 200) {
                setData(res.data.data)
                setStatus('success')
            }
        } catch (err) {
            setStatus('notfound')
            setData(null)
        } finally {
            setLoading(false)
            setIsOpen(true)
        }
    }

    return (
        <div className="bg-[#ededed] min-h-screen text-black font-sans">
            <HeaderMain />
            <div className='flex flex-col pt-32 items-center justify-center px-6'>
                <div className="text-center mb-12">
                    <h1 className='font-serif italic text-4xl lowercase'>Lacak Laporan</h1>
                    <p className='text-zinc-400 text-[10px] tracking-[0.5em] uppercase mt-2 font-bold'>Gunakan token untuk melihat status</p>
                </div>
                <form onSubmit={handleCheck} className='w-full max-w-md bg-white/70 backdrop-blur-md p-8 rounded-[2.5rem] shadow-sm border border-white flex flex-col gap-6'>
                    <div className='flex flex-col gap-2 group'>
                        <div className='flex items-center gap-3 text-zinc-400 group-focus-within:text-black transition-colors'>
                            <FaKey size={12} />
                            <span className='tracking-[0.3em] text-[9px] font-black uppercase'>Token Akses</span>
                        </div>
                        <input
                            required
                            type="text"
                            value={tokenInput}
                            onChange={(e) => setTokenInput(e.target.value)}
                            placeholder="Input token..."
                            className='bg-transparent border-b border-zinc-200 focus:border-black outline-none py-3 text-sm transition-all duration-300'
                        />
                    </div>
                    <button
                        disabled={loading}
                        className='bg-black text-[#ededed] py-4 rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all shadow-lg active:scale-95 disabled:bg-zinc-400'
                    >
                        {loading ? 'Checking...' : 'Cek Status Laporan'}
                    </button>
                </form>
            </div>
            {isOpen && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center px-6 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
                    <div className="bg-white rounded-[3rem] p-8 md:p-12 max-w-2xl w-full relative z-10 shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
                        {status === 'success' ? (
                            <div className="flex flex-col">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                                        <FaCheckCircle size={24} />
                                    </div>
                                    <div>
                                        <h2 className="font-serif italic text-3xl lowercase leading-none">Detail Laporan</h2>
                                        <p className="text-zinc-400 text-[9px] tracking-[0.2em] uppercase mt-1 font-black">Data ditemukan di sistem</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 border-t border-zinc-100 pt-8 text-[12px]">
                                    <div className="space-y-6">
                                        <div className="flex flex-col gap-1">
                                            <label className="text-zinc-400 uppercase tracking-widest text-[8px] font-black flex items-center gap-2"><FaUser /> Nama Lengkap</label>
                                            <p className="font-bold uppercase tracking-wider border-b border-zinc-50 pb-1">{data?.nama}</p>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <label className="text-zinc-400 uppercase tracking-widest text-[8px] font-black flex items-center gap-2"><FaIdCard /> NIS Siswa</label>
                                            <p className="font-bold tracking-widest border-b border-zinc-50 pb-1">{data?.nis}</p>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <label className="text-zinc-400 uppercase tracking-widest text-[8px] font-black flex items-center gap-2"><FaPhoneAlt /> WhatsApp</label>
                                            <p className="font-bold border-b border-zinc-50 pb-1">{data?.nomor}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="flex flex-col gap-1">
                                            <label className="text-zinc-400 uppercase tracking-widest text-[8px] font-black flex items-center gap-2"><FaInfoCircle /> Status Laporan</label>
                                            <div className="pt-1">
                                                <span className="px-4 py-1.5 bg-black text-white rounded-full text-[9px] font-black uppercase tracking-[0.2em]">
                                                    {data?.status || "PENDING"}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-zinc-400 uppercase tracking-widest text-[8px] font-black flex items-center gap-2"><FaBullhorn /> Isi Aduan</label>
                                            <div className="bg-[#f4f4f4] p-4 rounded-2xl italic text-zinc-600 leading-relaxed text-[11px]">
                                                "{data?.keluhan}"
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="w-full bg-black text-white py-4 rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-zinc-900 transition-all active:scale-95"
                                >
                                    Tutup Detail
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center py-10">
                                <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-8">
                                    <FaTimesCircle size={40} />
                                </div>
                                <h2 className="font-serif italic text-3xl mb-2 lowercase text-center">Token Tidak Valid</h2>
                                <p className="text-zinc-400 text-[10px] tracking-[0.3em] uppercase mb-10 font-bold text-center">Mohon periksa kembali token anda</p>

                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="w-full bg-black text-white py-5 rounded-full text-[11px] font-black uppercase tracking-[0.4em] shadow-xl"
                                >
                                    Kembali & Coba Lagi
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}