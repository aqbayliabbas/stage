"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeadline } from "../ui/SectionHeadline";

export const Testimonials = () => {
    return (
        <section className="bg-zinc-50/50 py-64 px-6 md:px-12 text-center relative overflow-hidden dots-light">
            <div className="max-w-[1400px] mx-auto relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <SectionHeadline className="lg:text-[80px] leading-[0.9]">When strategy comes first,<br />everything else clicks.</SectionHeadline>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-10 mt-32">
                    {[
                        { quote: "I've been building for 8 months. Stage helped me explain my edge in one sentence. Now our copy actually sounds like us.", name: "Alex M.", role: "CEO, Stage Starter" },
                        { quote: "I thought I had a logo problem. Turns out I had a positioning problem. Stage found it in the first 10 minutes.", name: "Sarah K.", role: "Founder, Bloom Intel" },
                        { quote: "The Monthly Audit is like having a CMO in your corner. It's the only tool that actually pressure-tests our strategy.", name: "James R.", role: "Founder, Velocity" }
                    ].map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: 0.2 + (i * 0.2) }}
                            className="bg-white p-14 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-zinc-100 relative text-left hover:shadow-premium transition-all group"
                        >
                            <span className="text-[140px] font-serif text-primary-yellow absolute -top-12 -left-2 leading-none opacity-10 group-hover:opacity-20 transition-all transform -rotate-12">"</span>
                            <p className="text-[20px] text-zinc-800 leading-[1.6] mb-12 relative z-10 font-medium italic">"{t.quote}"</p>
                            <div className="relative z-10 flex items-center gap-5">
                                <div className="w-12 h-12 rounded-xl bg-zinc-100 border-2 border-white shadow-sm flex items-center justify-center font-bold text-[12px] text-near-black">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-[14px] font-bold text-near-black uppercase tracking-[0.2em]">{t.name}</p>
                                    <p className="text-[11px] text-zinc-400 font-bold uppercase tracking-[0.2em] mt-1">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
