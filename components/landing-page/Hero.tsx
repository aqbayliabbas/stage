"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, User, Brain, Cpu, Sun as SunLight, ArrowRight, File as Page, Monitor as Component, Palette, TextT as FontSize, Target as Strategy, Megaphone, Globe, Target as ArcheryMatch } from "@phosphor-icons/react";
import { Button } from "../ui/Button";
import { createClient } from "@/lib/supabase/client";
import { useState, useEffect } from "react";
import Link from "next/link";

export const Hero = () => {
    const [user, setUser] = useState<any>(null);
    const supabase = createClient();

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
        };
        getUser();
    }, [supabase]);

    return (
        <section className="relative pt-32 pb-32 px-6 md:px-12 flex flex-col items-center overflow-hidden bg-white min-h-screen dots-light">
            {/* Cinematic Background Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
                <motion.div
                    animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.2, 1] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary-yellow/15 blur-[150px] rounded-full"
                />
                <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-mint-green/5 blur-[120px] rounded-full" />
            </div>

            {/* Soft decorative background paths with animated dashed lines */}
            <svg className="absolute w-full h-full left-0 top-0 pointer-events-none z-0 opacity-40 hidden md:block" xmlns="http://www.w3.org/2000/svg">
                <motion.path
                    animate={{ strokeDashoffset: [0, -20] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 1.5 }}
                    d="M-100 500 Q 200 500 250 800" stroke="#d4d4d8" strokeWidth="1" fill="none" strokeDasharray="4 4"
                />
                <motion.path
                    animate={{ strokeDashoffset: [0, -20] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 1.5 }}
                    d="M1200 200 Q 1200 400 1600 450" stroke="#d4d4d8" strokeWidth="1" fill="none" strokeDasharray="4 4"
                />
                <motion.path
                    animate={{ strokeDashoffset: [0, 20] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 2 }}
                    d="M 250,550 L 0,550" stroke="#e4e4e7" strokeWidth="1" fill="none" strokeDasharray="4 4"
                />
                <motion.path
                    animate={{ strokeDashoffset: [0, 20] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 2 }}
                    d="M 1200,200 L 1200,0" stroke="#e4e4e7" strokeWidth="1" fill="none" strokeDasharray="4 4"
                />
            </svg>

            {/* Main Content (Split Layout) */}
            <div className="max-w-[1400px] w-full relative z-10 mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                {/* Left Column: Text and Buttons */}
                <div className="text-left flex flex-col items-start lg:pr-8">
                    <motion.h1
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[48px] md:text-[72px] lg:text-[90px] font-serif font-bold leading-[1] mb-8 tracking-tight text-near-black"
                    >
                        Your brand isn't<br />
                        your logo. It's <span className="hand-underline decoration-primary-yellow italic">your edge.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                        className="text-[18px] md:text-[20px] text-zinc-600 leading-relaxed max-w-[600px] mb-12 font-sans font-medium"
                    >
                        Expert brand strategy for founders who refuse to launch on guesswork. Get your complete strategic foundation in one session—without the $5,000 agency price tag.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 z-20 relative w-full sm:w-auto"
                    >
                        <Link href={user ? "/discovery" : "/login"} className="w-full sm:w-auto">
                            <Button className="w-full px-12 py-6 text-[16px] shadow-glow font-bold z-10 border-none bg-primary-yellow hover:bg-black hover:text-white transition-all text-near-black">
                                Initialize Architecture
                            </Button>
                        </Link>
                        <a href="#how-it-works" className="text-[13px] text-near-black font-bold uppercase tracking-widest hover:text-primary-yellow transition-colors flex items-center justify-center sm:justify-start gap-3 group z-10 px-4">
                            See the OS in Action
                            <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                                <ArrowRight weight="bold" className="w-4 h-4" />
                            </motion.span>
                        </a>
                    </motion.div>

                    {/* Trust Indicators */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="mt-16 pt-8 border-t border-zinc-100 w-full flex items-center gap-5"
                    >
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-zinc-100 flex items-center justify-center shadow-sm">
                                    <User weight="bold" className="text-zinc-400 w-5 h-5" />
                                </div>
                            ))}
                            <div className="w-10 h-10 rounded-full border-2 border-white bg-primary-yellow flex items-center justify-center text-[11px] font-bold text-near-black shadow-sm">
                                +10
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="text-[13px] font-black text-near-black uppercase tracking-widest leading-none">Used by +10 founders</p>
                            <div className="flex items-center gap-1.5">
                                <div className="flex gap-0.5">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <div key={star} className="w-2 h-2 bg-primary-yellow rounded-full" />
                                    ))}
                                </div>
                                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-tighter">Verified Result</span>
                            </div>
                        </div>
                    </motion.div>
```
                </div>

                {/* Right Column: Animated Strategic Synthesis Illustration */}
                <div className="relative flex justify-center lg:justify-end items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full max-w-[540px] aspect-[4/5] bg-zinc-950 rounded-[32px] p-2 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.3)] border border-white/5 relative overflow-hidden"
                    >
                        {/* Feed Header */}
                        <div className="h-16 px-8 flex items-center justify-between border-b border-white/5 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-20">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-primary-yellow rounded-md flex items-center justify-center">
                                    <SunLight weight="fill" className="text-black w-5 h-5" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-white font-bebas tracking-widest text-xs uppercase leading-none">Stage OS</span>
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-mint-green animate-pulse" />
                                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Engine: Operational</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex gap-1.5">
                                    <div className="w-1 h-3 bg-zinc-800 rounded-full" />
                                    <div className="w-1 h-3 bg-zinc-700 rounded-full" />
                                    <div className="w-1 h-3 bg-zinc-600 rounded-full" />
                                </div>
                            </div>
                        </div>

                        {/* Strategic Feed (Results-Driven Architecture) */}
                        <div className="p-8 space-y-8 overflow-hidden">
                            {/* Entry 1: System Result */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.2, duration: 0.5 }}
                                className="flex flex-col gap-2 max-w-[95%]"
                            >
                                <div className="bg-zinc-800/40 rounded-xl rounded-tl-none p-5 border border-white/5">
                                    <p className="text-zinc-500 text-[10px] uppercase tracking-[3px] font-black mb-3">Synthesis finalized</p>
                                    <p className="text-white text-[16px] leading-relaxed font-sans font-medium">
                                        Strategic architecture locked. Market asymmetry detected and neutralized through high-gravity positioning.
                                    </p>
                                </div>
                            </motion.div>

                            {/* Entry 2: Strategic Infrastructure Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 2.8, duration: 0.6 }}
                                className="flex flex-col gap-2 max-w-full"
                            >
                                <div className="bg-zinc-900 rounded-xl p-6 border border-primary-yellow/20 shadow-[0_20px_40px_rgba(245,183,49,0.1)] space-y-6">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-[10px] text-zinc-550 uppercase tracking-[2px] font-black mb-1 opacity-60">Brand Framework</p>
                                            <p className="text-xl text-white font-serif font-bold">The Surgical Elite</p>
                                        </div>
                                        <div className="w-10 h-10 bg-primary-yellow/10 rounded-lg flex items-center justify-center border border-primary-yellow/20">
                                            <Strategy weight="bold" className="text-primary-yellow w-5 h-5" />
                                        </div>
                                    </div>

                                    <div className="h-[1px] bg-white/5 w-full" />

                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <p className="text-[9px] text-zinc-500 uppercase tracking-[2px] font-black mb-1">Positioning Voice</p>
                                            <p className="text-[13px] text-zinc-300 font-bold">Absolute Authority</p>
                                        </div>
                                        <div>
                                            <p className="text-[9px] text-zinc-500 uppercase tracking-[2px] font-black mb-1">Architecture Edge</p>
                                            <p className="text-[13px] text-zinc-300 font-bold font-bebas tracking-[1px]">Premium Density</p>
                                        </div>
                                    </div>

                                    <div className="pt-2">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: "100%" }}
                                            transition={{ delay: 3.5, duration: 1.5, ease: "circOut" }}
                                            className="h-1 bg-primary-yellow rounded-full shadow-[0_0_15px_rgba(245,183,49,0.4)]"
                                        />
                                    </div>
                                </div>
                            </motion.div>

                            {/* Entry 3: Founder Action (System Confirmation) */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 5, duration: 0.5 }}
                                className="flex flex-col items-end gap-2 ml-auto max-w-[85%]"
                            >
                                <div className="bg-white rounded-xl rounded-tr-none p-5 shadow-2xl scale-[1.02]">
                                    <p className="text-black font-black text-[15px] leading-relaxed font-sans">
                                        Foundational clarity established. Proceed with global initialization.
                                    </p>
                                </div>
                                <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-[2px] mr-1 text-right">Founder Protocol</span>
                            </motion.div>

                            {/* Entry 4: Final System Action */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 6.5, duration: 0.4 }}
                                className="flex items-center justify-center pt-4"
                            >
                                <div className="bg-primary-yellow/10 border border-primary-yellow/30 px-6 py-3 rounded-full flex items-center gap-3">
                                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}>
                                        <Cpu weight="bold" className="text-primary-yellow w-4 h-4" />
                                    </motion.div>
                                    <span className="text-primary-yellow/80 font-bebas tracking-[3px] text-[10px] uppercase">Integrating Brand Infrastructure</span>
                                </div>
                            </motion.div>
                        </div>

                        {/* Visual Decorative Overlay */}
                        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent z-10 pointer-events-none" />
                        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[110%] h-[1px] bg-white/10 blur-[2px]" />
                        <div className="absolute bottom-8 left-8 right-8 h-12 bg-zinc-900 border border-white/5 rounded-2xl flex items-center px-4 justify-between">
                            <span className="text-zinc-600 text-xs font-medium tracking-wide">Enter your strategic intent...</span>
                            <div className="w-8 h-8 rounded-xl bg-zinc-800 flex items-center justify-center">
                                <ArrowRight className="w-4 h-4 text-zinc-500" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Background Decorative Bloom for the interface */}
                    <div className="absolute -z-10 w-[600px] h-[600px] bg-primary-yellow/10 blur-[120px] rounded-full" />
                </div>
            </div>
        </section>
    );
};
