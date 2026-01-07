import Link from 'next/link'
import React from 'react'
import { Github, Twitter, Linkedin, Heart, Link2 } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-muted/10 border-t border-border py-12">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-3">
                        <div className="flex items-center gap-2">
                             <div className='gradient-bg p-1 rounded-lg'>
                                <Link2 className='w-4 h-4 text-white' />
                            </div>
                            <span className="text-xl font-bold gradient-text">LinkZap</span>
                        </div>
                        <p className="text-muted-foreground text-xs font-medium max-w-xs text-center md:text-left">
                            Built for speed. Designed for simplicity.
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-6">
                        <div className="flex gap-8 text-xs font-semibold uppercase tracking-wider">
                            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                            <Link href="/about" className="hover:text-primary transition-colors">About</Link>
                            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
                            <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 text-muted-foreground/60">
                        <Link href="#" className="hover:text-foreground transition-colors transition-transform hover:scale-110"><Twitter className="w-4 h-4" /></Link>
                        <Link href="https://github.com/StackFox" target="_blank" className="hover:text-foreground transition-colors transition-transform hover:scale-110"><Github className="w-4 h-4" /></Link>
                        <Link href="https://www.linkedin.com/in/rakshit-codes/" target="_blank" className="hover:text-foreground transition-colors transition-transform hover:scale-110"><Linkedin className="w-4 h-4" /></Link>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    <p>© 2026 LinkZap. All rights reserved.</p>
                    <div className="flex items-center gap-1">
                        Made with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> by <span className="text-foreground">Rakshit Sharma</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
