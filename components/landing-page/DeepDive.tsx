"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "@phosphor-icons/react";
import { Button } from "../ui/Button";
import { SectionHeadline } from "../ui/SectionHeadline";

export const DeepDive = () => {
    const pillars = ["Purpose", "Vision", "Mission", "Values", "Audience Profile", "Positioning Statement", "Brand Personality", "Tone of Voice", "Competitive Positioning"];

    return (
        <section id="deep-dive" className="bg-warm-cream/30 py-64 px-6 md:px-12 relative overflow-hidden dots-light">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-yellow/10 blur-[150px] rounded-full" />
            <div className="max-w-[1400px] mx-auto relative z-10 grid lg:grid-cols-[1fr_580px] gap-24 items-center">
                <div>
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <SectionHeadline className="lg:text-[80px] leading-[0.9]">Nine pillars.<br />One document.<br />Full control.</SectionHeadline>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                        className="text-[20px] text-zinc-800 leading-[1.8] mb-12 space-y-6 max-w-[580px] font-normal opacity-90"
                    >
                        <p>Every Stage session produces a complete brand strategy document   the same framework used in $5,000 agency engagements, built in one session, delivered instantly.</p>
                        <p>Accessible in your dashboard. Downloadable as a beautifully designed PDF. Yours to reference, update, and build from   forever.</p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 mb-16">
                        {pillars.map((p, i) => (
                            <motion.div
                                key={p}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: 0.3 + (i * 0.05), duration: 0.5 }}
                                className="flex items-center gap-4 text-[16px] font-bold text-near-black"
                            >
                                <div className="w-6 h-6 rounded-full bg-mint-green flex items-center justify-center shadow-glow">
                                    <Check className="w-3.5 h-3.5 text-white" />
                                </div>
                                {p}
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                    >
                        <Button className="px-14 py-6 text-[18px]">Build strategy document <ArrowRight className="w-5 h-5 ml-2" /></Button>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="bg-white p-2 md:p-4 rounded-3xl shadow-[0_50px_100px_rgba(0,0,0,0.08)] border border-white relative group"
                >
                    <div className="bg-zinc-50/50 rounded-[22px] p-12 md:p-16 border border-zinc-100 noise relative overflow-hidden">
                        <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#bbb] mb-10">BRAND STRATEGY OS v1</div>
                        <h3 className="text-[32px] font-serif font-bold text-near-black mb-16 leading-tight">Master Strategy   <span className="text-[#ddd] italic font-normal">Founder Insight</span></h3>

                        <div className="space-y-10">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="pl-6 border-l-4 border-primary-yellow/40 group-hover:border-primary-yellow transition-colors">
                                    <div className="h-3 w-[40%] bg-zinc-200/50 rounded-full mb-4"></div>
                                    <div className="h-2 w-full bg-zinc-100/50 rounded-full"></div>
                                    <div className="h-2 w-[75%] bg-zinc-100/50 rounded-full mt-3"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
