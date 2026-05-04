"use client"
import { api } from '@/api/api'
import HeaderMain from '@/components/HeaderMain'
import React, { useState } from 'react'
import { FaUser, FaIdCard, FaLock, FaVoicemail, FaMailchimp, FaMailBulk } from 'react-icons/fa'

export default function page() {

    const [change, setChange] = useState({
        email: "",
        name: "",
        password: ""
    })

    const handleChange = (e: any) => {
        setChange({
            ...change, [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        try {
            const res = await api.post("/register", change)
            console.log(res)
            if (res.status === 200) {
                alert("Berhasil Membuat Akun")
            }
        } catch (Err) {
            console.log("Errornya :", Err)
        }
    }


    return (
        <div className="bg-[#ededed] min-h-screen">
            <HeaderMain />
            <div className='flex flex-col pt-24 h-screen items-center justify-center px-6'>
                <div className="text-center mb-12">
                    <h1 className='font-serif italic text-4xl text-black'>Register</h1>
                    <p className='text-zinc-400 text-[10px] tracking-[0.5em] uppercase mt-2'>Buat Akun Atmint Cuy</p>
                </div>
                <form onSubmit={handleSubmit} className='flex flex-col gap-10 w-full max-w-md'>
                    <div className='flex flex-col gap-2 group'>
                        <div className='flex items-center gap-3 text-zinc-500 group-focus-within:text-black transition-colors'>
                            <FaUser size={14} />
                            <span className='tracking-[0.3em] text-[10px] font-bold uppercase'>Username</span>
                        </div>
                        <input
                            onChange={handleChange}
                            value={change.name}
                            name='name'
                            type="text"
                            placeholder="Masukkan Namamu..."
                            className='bg-transparent border-b border-zinc-300 focus:border-black outline-none py-2 text-sm transition-all duration-300 placeholder:text-zinc-300'
                        />
                    </div>
                    <div className='flex flex-col gap-2 group'>
                        <div className='flex items-center gap-3 text-zinc-500 group-focus-within:text-black transition-colors'>
                            <FaMailBulk size={14} />
                            <span className='tracking-[0.3em] text-[10px] font-bold uppercase'>EMAIL</span>
                        </div>
                        <input
                            onChange={handleChange}
                            value={change.email}
                            name='email'
                            type="text"
                            placeholder="Email mu.."
                            className='bg-transparent border-b border-zinc-300 focus:border-black outline-none py-2 text-sm transition-all duration-300 placeholder:text-zinc-300'
                        />
                    </div>
                    <div className='flex flex-col gap-2 group'>
                        <div className='flex items-center gap-3 text-zinc-500 group-focus-within:text-black transition-colors'>
                            <FaLock size={14} />
                            <span className='tracking-[0.3em] text-[10px] font-bold uppercase'>Password</span>
                        </div>
                        <input
                            onChange={handleChange}
                            value={change.password}
                            name='password'
                            type="password"
                            placeholder="••••••••"
                            className='bg-transparent border-b border-zinc-300 focus:border-black outline-none py-2 text-sm transition-all duration-300 placeholder:text-zinc-300'
                        />
                    </div>
                    <button type='submit' className='mt-4 bg-black text-[#ededed] py-4 rounded-full text-[12px] font-bold uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all active:scale-95 shadow-xl shadow-black/10'>
                        Create Account
                    </button>

                </form>
            </div>
        </div>
    )
}