"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "@phosphor-icons/react";
import { SectionHeadline } from "../ui/SectionHeadline";

export const WhoItsFor = () => {
    return (
        <section id="for-founders" className="bg-white py-64 px-6 md:px-12 border-t border-zinc-100 dots-light">
            <div className="max-w-[1400px] mx-auto text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <SectionHeadline className="lg:text-[86px] leading-[0.9]">Built for founders who<br />are tired of sounding<br />like everyone else.</SectionHeadline>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-16 lg:gap-32 mt-32 text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-zinc-50 p-14 rounded-3xl border border-zinc-100 relative group overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-32 h-32 bg-mint-green/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <h4 className="text-[12px] font-bold text-near-black uppercase tracking-[0.3em] mb-12 border-b border-zinc-200 pb-8">This is for you if:</h4>
                        <ul className="space-y-8">
                            {[
                                "You're 0–12 months into building",
                                "You have a logo but no strategy",
                                "You write copy that sounds like a template",
                                "You can't explain your edge in one sentence",
                                "You refuse to launch on guesswork",
                                "You're building with long-term intention"
                            ].map((item, i) => (
                                <motion.li
                                    key={item}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    className="flex gap-5 text-near-black text-[19px] font-semibold leading-tight"
                                >
                                    <div className="w-6 h-6 rounded-full bg-white border border-zinc-200 flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5 text-mint-green" />
                                    </div>
                                    {item}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="p-14"
                    >
                        <h4 className="text-[12px] font-black text-zinc-400 uppercase tracking-[0.3em] mb-12 border-b border-zinc-100 pb-8">This isn't for you if:</h4>
                        <ul className="space-y-8">
                            {[
                                "You already have a full brand team",
                                "You're just looking for a logo generator",
                                "You're not ready to talk about your vision",
                                "You think strategy is a one-time 'hack'"
                            ].map((item, i) => (
                                <motion.li
                                    key={item}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 + (i * 0.1) }}
                                    className="flex gap-5 text-near-black/40 text-[19px] font-bold leading-tight italic"
                                >
                                    <div className="w-6 h-6 rounded-full bg-zinc-50 flex items-center justify-center shrink-0">
                                        <ArrowRight className="w-3 h-3 text-zinc-200 transform rotate-180" />
                                    </div>
                                    {item}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
