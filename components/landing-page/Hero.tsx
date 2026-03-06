"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, User, Brain, Cpu, Sun as SunLight, ArrowRight, File as Page, Monitor as Component, Palette, TextT as FontSize, Target as Strategy, Megaphone, Globe, Target as ArcheryMatch } from "@phosphor-icons/react";
import { Button } from "../ui/Button";
import { SignUpButton } from "@clerk/nextjs";

export const Hero = () => {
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

            {/* Main Content (Text and Buttons) */}
            <div className="max-w-[1200px] w-full text-center relative z-10 mt-12 md:mt-24">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[56px] md:text-[80px] lg:text-[110px] font-serif font-bold leading-[0.9] mb-10 tracking-tight text-near-black"
                >
                    Your brand isn't<br className="hidden sm:block" />
                    your logo. It's <span className="hand-underline decoration-primary-yellow italic">your edge.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="text-[20px] md:text-[22px] text-zinc-600 leading-[1.6] max-w-[700px] mx-auto mb-16 font-sans font-normal"
                >
                    Expert brand strategy for founders who refuse to launch on guesswork. Get your complete strategic foundation in one session   without the $5,000 agency price tag.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-24 z-20 relative"
                >
                    <SignUpButton forceRedirectUrl="/discovery">
                        <Button className="px-14 py-6 text-[18px] shadow-glow font-bold z-10 border-none bg-primary-yellow hover:bg-primary-yellow/90 text-near-black">Initialize Architecture</Button>
                    </SignUpButton>
                    <a href="#how-it-works" className="text-[14px] text-near-black font-bold uppercase tracking-widest hover:text-primary-yellow transition-colors flex items-center gap-2 group z-10">
                        See the OS in Action
                        <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                            <ArrowRight className="w-4 h-4" />
                        </motion.span>
                    </a>
                </motion.div>
            </div>

            {/* Dashboard Visual Representation */}
            <div className="relative w-full max-w-[1400px] h-[500px] flex justify-center z-10 pointer-events-none hidden md:flex mt-[-20px]">

                {/* Center Node (Stage) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="absolute top-[35%] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center"
                >
                    <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="bg-near-black rounded-full px-8 py-4 flex items-center justify-center gap-3 shadow-[0_15px_40px_rgba(10,10,11,0.2)] ring-4 ring-white"
                    >
                        <SunLight className="text-primary-yellow w-5 h-5 flex-shrink-0" />
                        <span className="text-white font-bold text-[16px] tracking-wide whitespace-nowrap">Stage</span>
                    </motion.div>

                    {/* Animated Pulsing Ring behind the center node */}
                    <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [0.15, 0, 0.15] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                        className="absolute inset-0 bg-near-black rounded-full -z-10 blur-sm"
                    />

                    {/* Left connection line */}
                    <div className="absolute top-[32px] -left-[200px] w-[200px] h-[1px] bg-zinc-200 border-t border-zinc-300 border-dashed opacity-50" />

                    {/* Animated Particles Left */}
                    <div className="absolute top-[22px] -left-[200px] w-[200px] h-[20px] overflow-hidden">
                        <motion.div
                            animate={{ x: [-20, 200], opacity: [0, 1, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                            className="absolute top-[9.5px] left-0 w-2 h-2 bg-near-black rounded-full shadow-[0_0_8px_rgba(10,10,11,0.6)]"
                        />
                        <motion.div
                            animate={{ x: [-20, 200], opacity: [0, 1, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear", delay: 1 }}
                            className="absolute top-[9.5px] left-0 w-2 h-2 bg-zinc-700 rounded-full shadow-[0_0_8px_rgba(10,10,11,0.4)]"
                        />
                    </div>

                    {/* Right connection line */}
                    <div className="absolute top-[32px] -right-[200px] w-[200px] h-[1px] bg-zinc-200 border-t border-zinc-300 border-dashed opacity-50" />

                    {/* Animated Particles Right */}
                    <div className="absolute top-[22px] -right-[200px] w-[200px] h-[20px] overflow-hidden">
                        <motion.div
                            animate={{ x: [200, -20], opacity: [0, 1, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                            className="absolute top-[9px] left-0 w-2.5 h-2.5 bg-near-black rounded-full shadow-[0_0_10px_rgba(10,10,11,0.6)]"
                        />
                    </div>

                    {/* Tiny nodes on left line */}
                    <div className="absolute top-[32px] -left-[100px] -translate-x-1/2 -translate-y-1/2 bg-white w-7 h-7 rounded-full border border-zinc-200 shadow-sm flex items-center justify-center">
                        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-2.5 h-2.5 bg-near-black rounded-full" />
                    </div>
                </motion.div>

                {/* Left Side Visual Elements */}
                <div className="absolute left-[3%] lg:left-[8%] xl:left-[12%] top-[-5%] flex flex-col gap-12">
                    {/* Top Left Card (Brand Clarity Toggle) */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
                        transition={{
                            opacity: { delay: 0.5, duration: 0.8 },
                            x: { delay: 0.5, duration: 0.8 },
                            y: { repeat: Infinity, duration: 5, ease: "easeInOut" }
                        }}
                        className="bg-white rounded-2xl p-5 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.06)] border border-slate-100/80 w-[240px]"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <span className="font-extrabold text-2xl text-near-black font-sans">15<span className="text-xs text-zinc-400 align-top">%</span></span>
                                <span className="text-[11px] font-semibold text-zinc-500 leading-tight uppercase tracking-wide">Clarity<br />Without Stage</span>
                            </div>
                            <div className="w-[34px] h-[20px] bg-zinc-200 rounded-full flex items-center p-0.5">
                                <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                        <div className="w-full h-[1px] bg-zinc-50 mb-4" />
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <motion.span
                                    animate={{ color: ["#f5b731", "#eab308", "#f5b731"] }}
                                    transition={{ repeat: Infinity, duration: 3 }}
                                    className="font-extrabold text-2xl text-primary-yellow font-sans"
                                >
                                    100<span className="text-xs text-yellow-400 align-top">%</span>
                                </motion.span>
                                <span className="text-[11px] font-bold text-near-black leading-tight uppercase tracking-wide">Clarity<br />With Stage</span>
                            </div>
                            <div className="w-[34px] h-[20px] bg-mint-green rounded-full flex items-center justify-end p-0.5 shadow-inner">
                                <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Bottom Left Card (Core Foundation) */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
                        transition={{
                            opacity: { delay: 0.6, duration: 0.8 },
                            x: { delay: 0.6, duration: 0.8 },
                            y: { repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }
                        }}
                        className="bg-white rounded-[24px] p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] border border-slate-100/80 w-[280px] lg:translate-x-12 relative z-20"
                    >
                        <h4 className="text-[13px] font-bold text-near-black mb-4 tracking-tight flex items-center gap-2 uppercase">
                            <span className="w-2 h-2 rounded-full bg-mint-green animate-pulse" />
                            Core Foundation
                        </h4>
                        <div className="grid grid-cols-3 gap-3">
                            <div className="aspect-square bg-zinc-50 rounded-xl" />

                            {/* Color Modules */}
                            <motion.div whileHover={{ scale: 1.1 }} className="aspect-square bg-warm-cream rounded-xl flex items-center justify-center overflow-hidden shadow-inner cursor-pointer border border-primary-yellow/20 relative">
                                <div className="absolute top-1 right-1 w-2 h-2 bg-primary-yellow rounded-full" />
                                <div className="absolute bottom-1 left-1 w-2 h-2 bg-mint-green rounded-full" />
                            </motion.div>

                            <div className="aspect-square bg-zinc-50 rounded-xl" />

                            {/* Typography */}
                            <motion.div whileHover={{ scale: 1.1 }} className="aspect-square bg-mint-green/10 rounded-xl flex items-center justify-center overflow-hidden shadow-inner cursor-pointer border border-mint-green/30">
                                <span className="font-serif text-2xl font-bold text-mint-green">Aa</span>
                            </motion.div>

                            <div className="aspect-square bg-zinc-50 rounded-xl" />

                            {/* Logo Grid */}
                            <motion.div whileHover={{ scale: 1.1 }} className="aspect-square bg-blue-50 rounded-xl flex items-center justify-center overflow-hidden shadow-inner cursor-pointer border border-blue-200/50">
                                <div className="w-6 h-6 border-2 border-blue-400 rounded-sm rotate-45" />
                            </motion.div>

                            <div className="aspect-square bg-zinc-50 rounded-xl" />

                            {/* Strategy Framework */}
                            <motion.div whileHover={{ scale: 1.1 }} className="aspect-square bg-orange-50 rounded-xl flex items-center justify-center overflow-hidden shadow-inner cursor-pointer border border-orange-200 flex-col gap-1">
                                <div className="w-5 h-1 bg-orange-300 rounded-full" />
                                <div className="w-4 h-1 bg-orange-300 rounded-full" />
                                <div className="w-6 h-1 bg-orange-300 rounded-full" />
                            </motion.div>

                            <div className="aspect-square bg-zinc-50 rounded-xl" />
                        </div>
                    </motion.div>
                </div>

                {/* Right Side Visual Elements */}
                <div className="absolute right-[3%] lg:right-[8%] xl:right-[12%] top-[-10%] flex flex-col gap-12 items-end">
                    {/* Top Right Card (Living Guidelines) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
                        transition={{
                            opacity: { delay: 0.5, duration: 0.8 },
                            x: { delay: 0.5, duration: 0.8 },
                            y: { repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }
                        }}
                        className="bg-white/90 backdrop-blur-md rounded-2xl p-5 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.06)] border border-slate-100 max-w-[220px]"
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <div className="bg-mint-green/10 p-1.5 rounded-lg border border-mint-green/20">
                                <ShieldCheck className="w-4 h-4 text-mint-green" />
                            </div>
                            <span className="text-[11px] font-bold text-near-black uppercase tracking-widest leading-tight">Living Brand<br />Guidelines</span>
                        </div>
                        <div className="h-28 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-mint-green/10 to-white rounded-xl flex items-center justify-center border border-mint-green/30 relative overflow-hidden">
                            {/* Animated dotted grid inside the module */}
                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                                className="absolute inset-[-20px] opacity-30 bg-[radial-gradient(#2ee89a_1px,transparent_1px)] bg-[size:10px_10px]"
                            />
                            {/* Document/Playbook Graphic */}
                            <motion.div
                                animate={{ scale: [1, 1.05, 1], boxShadow: ["0 0 20px rgba(46,232,154,0.3)", "0 0 35px rgba(46,232,154,0.5)", "0 0 20px rgba(46,232,154,0.3)"] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="w-12 h-14 bg-mint-green rounded-lg flex flex-col items-center justify-center relative z-10 p-2 gap-1.5"
                            >
                                <div className="w-full h-1 bg-white/50 rounded-full" />
                                <div className="w-full h-1 bg-white/80 rounded-full" />
                                <div className="w-2/3 h-1 bg-white/50 rounded-full self-start" />
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Bottom Right Card (Unified Channels Graph) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
                        transition={{
                            opacity: { delay: 0.7, duration: 0.8 },
                            x: { delay: 0.7, duration: 0.8 },
                            y: { repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 1.5 }
                        }}
                        className="bg-white rounded-[24px] p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.08)] border border-slate-100/80 w-[300px] lg:-translate-x-12 relative z-20"
                    >
                        {/* Title pill floating above */}
                        <div className="absolute -top-5 left-8 bg-white rounded-full px-5 py-2.5 border border-zinc-100 shadow-sm flex items-center gap-2 z-20">
                            <div className="w-6 h-6 bg-warm-cream/50 rounded-full flex items-center justify-center border border-primary-yellow/30">
                                <Cpu className="w-3.5 h-3.5 text-primary-yellow" />
                            </div>
                            <span className="text-[13px] font-bold text-near-black uppercase tracking-wide">Unified Outputs</span>
                        </div>

                        <div className="relative h-48 w-full flex items-center justify-center mt-2">
                            {/* Animated Lines connecting nodes */}
                            <svg className="absolute w-full h-full left-0 top-0 pointer-events-none z-0">
                                <motion.line animate={{ strokeDashoffset: [0, -10] }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} x1="150" y1="96" x2="60" y2="40" stroke="#e4e4e7" strokeWidth="1.5" strokeDasharray="4 4" />
                                <motion.line animate={{ strokeDashoffset: [0, -10] }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} x1="150" y1="96" x2="240" y2="40" stroke="#e4e4e7" strokeWidth="1.5" strokeDasharray="4 4" />
                                <motion.line animate={{ strokeDashoffset: [0, -10] }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} x1="150" y1="96" x2="60" y2="150" stroke="#e4e4e7" strokeWidth="1.5" strokeDasharray="4 4" />
                                <motion.line animate={{ strokeDashoffset: [0, -10] }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} x1="150" y1="96" x2="240" y2="150" stroke="#e4e4e7" strokeWidth="1.5" strokeDasharray="4 4" />
                                <motion.line animate={{ strokeDashoffset: [0, -10] }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} x1="150" y1="96" x2="150" y2="180" stroke="#e4e4e7" strokeWidth="1.5" strokeDasharray="4 4" />
                            </svg>

                            {/* Central node */}
                            <motion.div
                                animate={{ rotate: [0, 5, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                                className="w-14 h-14 bg-white rounded-2xl shadow-lg border border-zinc-100 flex items-center justify-center z-10 relative"
                            >
                                <div className="w-10 h-10 bg-warm-cream/30 rounded-xl flex items-center justify-center border border-primary-yellow/20">
                                    <SunLight className="w-6 h-6 text-primary-yellow" />
                                </div>
                            </motion.div>

                            {/* Channel Nodes */}
                            {[
                                { class: "top-2 left-6", label: "Website", icon: <Globe className="w-4 h-4" /> },
                                { class: "bottom-[-10px] left-1/2 -translate-x-1/2", label: "Ads", icon: <Megaphone className="w-4 h-4" /> },
                                { class: "top-2 right-6", label: "Social", icon: <div className="w-4 h-4 rounded-md border-2 border-slate-400" /> }
                            ].map((channel, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    className={`absolute ${channel.class} flex flex-col items-center gap-1.5 z-10 cursor-pointer`}
                                >
                                    <div className="relative">
                                        <div className="w-10 h-10 bg-white rounded-full shadow-md ring-4 ring-white flex items-center justify-center text-slate-500">
                                            {channel.icon}
                                        </div>
                                        <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-mint-green rounded-full border-2 border-white" />
                                    </div>
                                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{channel.label}</span>
                                </motion.div>
                            ))}

                            {/* Voice Node */}
                            <motion.div whileHover={{ scale: 1.1 }} className="absolute bottom-6 left-5 flex flex-col items-center gap-1.5 z-10 cursor-pointer">
                                <div className="w-9 h-9 bg-zinc-50 text-near-black rounded-full flex items-center justify-center ring-4 ring-white shadow-sm border border-zinc-200 font-serif font-black italic">
                                    "
                                </div>
                                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Voice</span>
                            </motion.div>

                            {/* Sales Node */}
                            <motion.div whileHover={{ scale: 1.1 }} className="absolute bottom-6 right-5 flex flex-col items-center gap-1.5 z-10 cursor-pointer">
                                <div className="w-9 h-9 bg-zinc-50 text-near-black rounded-full flex items-center justify-center ring-4 ring-white shadow-sm border border-zinc-200">
                                    <User className="w-4 h-4" />
                                </div>
                                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Sales</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
