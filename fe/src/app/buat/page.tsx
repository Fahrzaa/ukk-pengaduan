"use client"
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '@/api/api'
import HeaderMain from '@/components/HeaderMain'
import {
    FaUser,
    FaIdCard,
    FaClipboardList,
    FaPhoneAlt,
    FaCheckCircle,
    FaCopy
} from 'react-icons/fa'

export default function PengaduanPage() {
    const router = useRouter()

    const [form, setForm] = useState({
        nama: "",
        nis: "",
        nomor: "",
        keluhan: ""
    })
    const [isOpen, setIsOpen] = useState(false)
    const [token, setToken] = useState("")
    const [loading, setLoading] = useState(false)

    const handleChange = (e: any) => {
        setForm({
            ...form, [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e: any) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await api.post("/pengaduan", form)
            console.log(res.data)
            if (res.status === 200 || res.status === 201) {
                const receivedToken = res.data.data.token
                setToken(receivedToken)
                setIsOpen(true)
            }
        } catch (err) {
            console.error("Error:", err)
            alert("Gagal mengirim laporan.")
        } finally {
            setLoading(false)
        }
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(token)
        alert("Token disalin!")
    }

    return (
        <div className="bg-[#ededed] min-h-screen text-black">
            <HeaderMain />
            <div className='flex flex-col pt-32 min-h-screen items-center justify-center px-6 pb-20'>
                <div className="text-center mb-16">
                    <h1 className='font-serif italic text-5xl lowercase'>Buat Laporan</h1>
                    <p className='text-zinc-400 text-[10px] tracking-[0.6em] uppercase mt-4 font-bold font-sans'>Sistem Pengaduan Siswa</p>
                </div>
                <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 w-full max-w-2xl bg-white/40 p-10 rounded-[2.5rem] border border-white shadow-sm backdrop-blur-sm'>
                    <div className='flex flex-col gap-3 group'>
                        <div className='flex items-center gap-3 text-zinc-400 group-focus-within:text-black transition-colors uppercase font-black text-[9px] tracking-[0.3em]'>
                            <FaUser size={12} />
                            <span>Nama Lengkap</span>
                        </div>
                        <input
                            required
                            onChange={handleChange}
                            name='nama'
                            value={form.nama}
                            type="text"
                            placeholder="fahreza mandala..."
                            className='bg-transparent border-b border-zinc-200 focus:border-black outline-none py-2 text-sm transition-all duration-300 placeholder:text-zinc-300'
                        />
                    </div>
                    <div className='flex flex-col gap-3 group'>
                        <div className='flex items-center gap-3 text-zinc-400 group-focus-within:text-black transition-colors uppercase font-black text-[9px] tracking-[0.3em]'>
                            <FaIdCard size={12} />
                            <span>NIS</span>
                        </div>
                        <input
                            required
                            onChange={handleChange}
                            name='nis'
                            value={form.nis}
                            type="number"
                            placeholder="12345..."
                            className='bg-transparent border-b border-zinc-200 focus:border-black outline-none py-2 text-sm transition-all duration-300 placeholder:text-zinc-300'
                        />
                    </div>
                    <div className='flex flex-col gap-3 group'>
                        <div className='flex items-center gap-3 text-zinc-400 group-focus-within:text-black transition-colors uppercase font-black text-[9px] tracking-[0.3em]'>
                            <FaPhoneAlt size={12} />
                            <span>WhatsApp</span>
                        </div>
                        <input
                            required
                            onChange={handleChange}
                            name='nomor'
                            value={form.nomor}
                            type="text"
                            placeholder="0812..."
                            className='bg-transparent border-b border-zinc-200 focus:border-black outline-none py-2 text-sm transition-all duration-300 placeholder:text-zinc-300'
                        />
                    </div>
                    <div className='flex flex-col gap-3 group'>
                        <div className='flex items-center gap-3 text-zinc-400 group-focus-within:text-black transition-colors uppercase font-black text-[9px] tracking-[0.3em]'>
                            <FaClipboardList size={12} />
                            <span>Detail Aduan</span>
                        </div>
                        <input
                            required
                            onChange={handleChange}
                            name='keluhan'
                            value={form.keluhan}
                            type="text"
                            placeholder="Masalah sarana..."
                            className='bg-transparent border-b border-zinc-200 focus:border-black outline-none py-2 text-sm transition-all duration-300 placeholder:text-zinc-300'
                        />
                    </div>
                    <div className='md:col-span-2 mt-6'>
                        <button
                            disabled={loading}
                            type='submit'
                            className='w-full bg-black text-[#ededed] py-5 rounded-full text-[10px] font-black uppercase tracking-[0.4em] hover:bg-zinc-800 transition-all active:scale-95 disabled:bg-zinc-400 shadow-xl shadow-black/10'
                        >
                            {loading ? 'Processing...' : 'Submit Report'}
                        </button>
                    </div>
                </form>
            </div>
            {isOpen && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center px-6 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-md" onClick={() => setIsOpen(false)} />
                    <div className="bg-white rounded-[3rem] p-10 max-w-sm w-full relative z-10 shadow-2xl border border-white text-center animate-in zoom-in-95 duration-300">
                        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FaCheckCircle size={40} />
                        </div>
                        <h2 className="font-serif italic text-3xl mb-2 lowercase">Success</h2>
                        <p className="text-zinc-400 text-[10px] tracking-[0.2em] uppercase mb-8 font-bold">Laporan Terkirim!</p>
                        <div className="w-full bg-[#f4f4f4] p-5 rounded-2xl mb-8 border border-zinc-100">
                            <p className="text-[8px] font-black text-zinc-400 mb-2 uppercase tracking-widest text-left">Your Token:</p>
                            <div className="flex items-center justify-between gap-3">
                                <code className="text-[10px] font-mono text-black font-bold break-all text-left">
                                    {token || "TOKEN_NOT_FOUND"}
                                </code>
                                <button onClick={copyToClipboard} className="text-zinc-400 hover:text-black transition-colors">
                                    <FaCopy size={14} />
                                </button>
                            </div>
                        </div>
                        <button
                            onClick={() => router.push('/cek')}
                            className="w-full bg-black text-[#ededed] py-5 rounded-full text-[10px] font-black uppercase tracking-[0.4em] hover:bg-zinc-800 transition-all"
                        >
                            CEK STATUS
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}