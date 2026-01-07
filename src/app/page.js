"use client"
import React from 'react'
import Link from 'next/link'
import { Sparkles, ArrowRight, Zap, Shield, Globe } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-500">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 text-primary/10">
          <div className="absolute top-0 left-1/3 w-80 h-80 bg-current rounded-full blur-3xl opacity-30"></div>
        </div>

        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border-border mb-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold tracking-wide uppercase">Fast. Simple. Secure.</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            The World's Most <br />
            <span className="gradient-text">Elegant URL Shortener</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
            LinkZap is the minimal tool for professionals who value simplicity and speed. Shorten your links in seconds and share them everywhere. No login required!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <Link
              href="/shorten"
              className="gradient-bg text-white font-bold px-10 py-4 rounded-2xl shadow-lg hover:shadow-primary/30 transition-all hover:scale-105 flex items-center gap-2 text-lg"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/about"
              className="glass text-foreground font-bold px-10 py-4 rounded-2xl shadow-sm hover:bg-muted transition-all text-lg"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Simple Features */}
      <section className="py-20 border-t border-border bg-muted/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Instant</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Swift redirects that never keep you waiting.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Secure</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">Your data belongs to you. We keep it that way.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center mb-6 shadow-sm">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Global</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">High availability nodes across the globe.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
