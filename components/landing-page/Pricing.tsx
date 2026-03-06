"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "@phosphor-icons/react";
import { Button } from "../ui/Button";
import { SectionHeadline } from "../ui/SectionHeadline";

export const Pricing = () => {
    return (
        <section id="pricing" className="bg-white py-64 px-6 md:px-12 text-center relative overflow-hidden dots-light">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary-yellow/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-[1400px] mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <SectionHeadline className="lg:text-[86px] leading-[0.9]">One session to build.<br />Zero friction to scale.</SectionHeadline>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                    className="text-[22px] text-zinc-600 mb-24 max-w-[600px] mx-auto font-medium"
                >
                    Clear strategy shouldn't be a luxury. Choose your level of intelligence.
                </motion.p>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-stretch mb-24">
                    {/* Strategic Engine */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        whileHover={{ y: -10 }}
                        className="bg-white p-14 rounded-3xl border border-zinc-100 shadow-[0_30px_60px_rgba(0,0,0,0.03)] text-left flex flex-col group transition-all hover:shadow-premium"
                    >
                        <div className="flex items-baseline gap-3 mb-4">
                            <span className="text-[86px] font-serif font-bold text-near-black tracking-tighter leading-none">$39</span>
                            <span className="text-[22px] text-zinc-400 font-bold">/mo</span>
                        </div>
                        <p className="text-[18px] text-near-black font-semibold mb-12 italic tracking-tight opacity-80">Full Strategic Engine. Self-managed.</p>
                        <div className="space-y-6 mb-16 flex-1">
                            {[
                                "Brand Strategy Architecture (9 Pillars)",
                                "Interactive Strategic Hub Access",
                                "24/7 Strategic Engine Assistant",
                                "Continuous Voice Synchronization",
                                "Unlimited Strategic PDF Exports"
                            ].map((f, i) => (
                                <motion.div
                                    key={f}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 + (i * 0.1) }}
                                    className="flex items-start gap-4 text-[17px] text-near-black font-medium leading-tight"
                                >
                                    <div className="w-6 h-6 rounded-full bg-zinc-50 flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5 text-mint-green" />
                                    </div>
                                    {f}
                                </motion.div>
                            ))}
                        </div>
                        <Button className="w-full py-6 text-[18px] uppercase tracking-widest font-bold">Deploy Engine</Button>
                    </motion.div>

                    {/* Architecture OS */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        whileHover={{ y: -10 }}
                        className="bg-near-black p-14 rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.15)] text-left flex flex-col relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-48 h-48 bg-primary-yellow/10 blur-[80px] rounded-full group-hover:bg-primary-yellow/20 transition-all" />

                        <div className="flex items-center justify-between mb-10 relative z-10">
                            <span className="bg-primary-yellow text-near-black text-[10px] px-4 py-1.5 rounded-md font-bold uppercase tracking-widest shadow-glow">Managed</span>
                        </div>
                        <div className="flex items-baseline gap-3 mb-4 relative z-10 text-white">
                            <span className="text-[86px] font-serif font-bold tracking-tighter leading-none">$69</span>
                            <span className="text-[22px] text-zinc-500 font-bold">/mo</span>
                        </div>
                        <p className="text-[18px] text-zinc-300 font-semibold mb-12 italic tracking-tight relative z-10">Advanced OS + Expert Guidance.</p>
                        <div className="space-y-6 mb-16 flex-1 relative z-10 text-zinc-400">
                            {[
                                "Everything in Strategic Engine",
                                "Monthly Architecture Audit",
                                "Priority Blueprint Calibration",
                                "Strategic Content Briefings",
                                "Direct Architect Integration"
                            ].map((f, i) => (
                                <motion.div
                                    key={f}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.7 + (i * 0.1) }}
                                    className="flex items-start gap-4 text-[17px] font-medium leading-tight text-white/90"
                                >
                                    <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5 text-primary-yellow" />
                                    </div>
                                    {f}
                                </motion.div>
                            ))}
                        </div>
                        <Button variant="outline" className="w-full py-6 text-[18px] bg-white text-near-black border-white hover:bg-primary-yellow hover:border-primary-yellow uppercase tracking-widest font-bold relative z-10 transition-all">
                            Initialize Architecture OS
                        </Button>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    whileHover={{ scale: 1.01 }}
                    className="bg-zinc-50 border border-zinc-100 p-12 md:p-16 rounded-3xl flex flex-col lg:flex-row items-center justify-between gap-12 text-left shadow-sm hover:shadow-premium transition-all"
                >
                    <div className="max-w-[700px]">
                        <p className="text-near-black text-[22px] font-bold leading-tight tracking-tight">Ready to bring your strategy to life? Full brand identity design by our senior team. Fixed price. Exclusive to Stage users.</p>
                    </div>
                    <div className="flex flex-col items-center lg:items-end gap-4 shrink-0">
                        <span className="text-[48px] font-serif font-bold text-near-black tracking-tighter leading-none">$2,500</span>
                        <Button className="px-12 py-5 text-[16px] uppercase tracking-widest font-bold">Request Build</Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
