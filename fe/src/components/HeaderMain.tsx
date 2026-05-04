import Link from 'next/link'
import React from 'react'

export default function HeaderMain() {
    return (
        <nav className='absolute w-full z-50 top-0 left-0'>
            <div className='flex w-full justify-between items-center px-8 md:px-20 py-4'>
                <div className='flex items-center rounded-lg gap-3 cursor-pointer group'>
                    <div className='w-8 rotate-5 rounded-lg h-8 bg-black flex items-center justify-center transition-transform duration-500 group-hover:rotate-[180deg]'>
                        <span className='text-[#ededed] font-bold text-sm'>P</span>
                    </div>
                    <h1 className='text-black font-black text-xl uppercase'>
                        PENGADUAN
                    </h1>
                </div>
                <div className='hidden lg:flex gap-12 text-black/60 text-[11px] font-bold uppercase tracking-[0.3em]'>
                    <Link target='_blank' href="#" className='hover:text-black transition-colors relative group'>
                        @ICHSAN
                        <span className='absolute -bottom-1 left-0 w-0 h-[1.5px] bg-black transition-all duration-300 group-hover:w-full'></span>
                    </Link>
                    <Link target='_blank' href="#" className='hover:text-black transition-colors relative group'>
                        @GALANG
                        <span className='absolute -bottom-1 left-0 w-0 h-[1.5px] bg-black transition-all duration-300 group-hover:w-full'></span>
                    </Link>
                    <Link target='_blank' href="#" className='hover:text-black transition-colors relative group'>
                        @FAHREZA
                        <span className='absolute -bottom-1 left-0 w-0 h-[1.5px] bg-black transition-all duration-300 group-hover:w-full'></span>
                    </Link>
                    <Link target='_blank' href="#" className='hover:text-black transition-colors relative group'>
                        @AHMADREZA
                        <span className='absolute -bottom-1 left-0 w-0 h-[1.5px] bg-black transition-all duration-300 group-hover:w-full'></span>
                    </Link>
                </div>
                <div className='flex gap-8 items-center'>
                    <Link href={"/register"} className='text-black/80 text-[12px] font-bold uppercase tracking-widest hover:text-black transition-all border-b-2 border-transparent hover:border-black'>
                        Register
                    </Link>
                    <Link href={"/login"} className='group relative px-9 py-3 bg-black overflow-hidden rounded-full transition-all active:scale-95'>
                        <span className='relative z-10 text-[#ededed] text-[12px] font-bold uppercase tracking-widest'>
                            Login
                        </span>
                        <div className='absolute inset-0 bg-zinc-800 translate-y-full group-hover:translate-y-0 transition-transform duration-300'></div>
                    </Link>
                </div>
            </div>
        </nav>
    )
}