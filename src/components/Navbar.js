"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { useTheme } from "next-themes"
import { Sun, Moon, Link2 } from 'lucide-react'

const Navbar = () => {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => setMounted(true), [])

    return (
        <nav className='sticky top-0 z-50 h-20 glass flex justify-between px-6 md:px-20 items-center text-foreground transition-all duration-300'>
            <div className="logo font-bold text-2xl tracking-tight cursor-pointer">
                <Link href={"/"} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className='gradient-bg p-1.5 rounded-lg'>
                        <Link2 className='w-5 h-5 text-white' />
                    </div>
                    <span className='gradient-text'>LinkZap</span>
                </Link>
            </div>

            <ul className='hidden md:flex items-center gap-8 justify-center font-medium text-sm'>
                <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
                <li><Link href="/shorten" className="hover:text-primary transition-colors">Shorten</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>

            <div className='flex items-center gap-3 md:gap-6'>
                {mounted && (
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className='p-2.5 glass rounded-full hover:bg-muted transition-all active:scale-95 border-border'
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-blue-600" />}
                    </button>
                )}
                <Link
                    href={"/github"}
                    className="gradient-bg text-white font-bold px-5 py-2.5 rounded-full text-sm shadow-md hover:shadow-primary/20 hover:scale-105 transition-all duration-200"
                >
                    Github
                </Link>
            </div>
        </nav>
    )
}

export default Navbar
