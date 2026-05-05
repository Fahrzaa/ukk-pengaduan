import HeaderMain from '@/components/HeaderMain'
import ToggleDark from '@/components/Toggle'
import Link from 'next/link'
import React from 'react'

export default function Page() {
  return (
    <>
      <HeaderMain />
      <div className='flex h-screen w-full justify-center p-4 pb-4 pt-20 items-center '>
        <div className="relative flex flex-col justify-center items-center bg-[url('/bg.jpg')] w-full h-full bg-cover bg-center rounded-3xl p-6 md:p-20 shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 flex flex-col items-center">
            <h1 className='text-white font-extrabold italic text-4xl md:text-7xl uppercase text-center drop-shadow-2xl tracking-tighter'>
              PENGADUAN SEKOLAH
            </h1>
            <div className="w-20 h-1 bg-yellow-400 my-6 rounded-full"></div> {/* Variasi garis pemisah */}
            <span className='text-center max-w-2xl text-sm md:text-lg italic text-white leading-relaxed tracking-wide'>
              Website ini dikembangkan oleh bro bro dari jurusan RPL SMK Muhammadiyah 1 sebagai proyek tugas besar. Kami memadukan estetika modern dengan fungsionalitas sistem informasi yang presisi untuk menciptakan pengalaman pengguna yang lebih baik </span>
            <div className='flex gap-4'>
              <Link href={"/buat"} className="mt-8 px-8 h-content  py-3 bg-white text-black font-bold rounded-full hover:bg-yellow-400 transition-all uppercase text-sm">
                Buat Pengaduan
              </Link>
              <Link href={"/cek"} className="mt-8 px-8 h-content  py-3 bg-black text-white font-bold rounded-full hover:bg-yellow-400 transition-all uppercase text-sm">
                Cek Pengaduan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}