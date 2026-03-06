"use client";

import React from "react";
import { motion } from "framer-motion";
import { PaperPlaneRight as Send } from "@phosphor-icons/react";
import { SectionHeadline } from "../ui/SectionHeadline";

export const AIAssistant = () => {
    return (
        <section className="bg-white py-64 px-6 md:px-12 text-center relative overflow-hidden dots-light">
            <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-primary-yellow/5 blur-[100px] rounded-full" />
            <div className="max-w-[1400px] mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <SectionHeadline className="lg:text-[86px] leading-[0.9]">A strategist who knows<br />your business better<br />than anyone.</SectionHeadline>
                </motion.div>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                    className="text-[22px] text-zinc-600 max-w-[720px] mx-auto mb-24 leading-relaxed font-normal mt-10"
                >
                    The Stage strategic engine has your entire brand OS loaded as context. Every answer is grounded in your unique positioning   not generic advice.
                </motion.p>

                <div className="grid md:grid-cols-3 gap-10 mb-32">
                    {[
                        { tag: "VOICE", title: "Does this match my brand voice?", body: "Paste any copy, headline, or email into Stage. Get an instant score and specific suggestions grounded in your tone of voice." },
                        { tag: "CAMPAIGNS", title: "Plan my next campaign.", body: "Request a full campaign brief   objective, angle, messaging. Built on your specific brand strategy engine." },
                        { tag: "POSITIONING", title: "How should I talk about this?", body: "Stuck on a new feature? Stage gives you answers that are grounded in who you are   not who your competitors are." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: 0.3 + (i * 0.1) }}
                            className="bg-white text-left p-12 rounded-3xl border border-zinc-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_100px_rgba(0,0,0,0.08)] transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-24 h-24 bg-primary-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl" />
                            <p className="text-[11px] font-bold text-primary-yellow tracking-[0.25em] uppercase mb-8">{item.tag}</p>
                            <h4 className="text-[24px] font-bold text-near-black mb-6 tracking-tight group-hover:text-primary-yellow transition-colors leading-[1.3]">{item.title}</h4>
                            <p className="text-[17px] text-zinc-600 leading-[1.8] font-normal">{item.body}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="max-w-[800px] mx-auto bg-white rounded-[32px] shadow-[0_40px_100px_rgba(0,0,0,0.1)] overflow-hidden border border-zinc-100 text-left relative group"
                >
                    <div className="absolute inset-0 bg-primary-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="bg-zinc-50 p-6 border-b border-zinc-100 flex items-center justify-between">
                        <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-zinc-200"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-zinc-200"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-zinc-200"></div>
                        </div>
                    </div>
                    <div className="p-10 md:p-14 space-y-12">
                        <div className="flex flex-col items-end">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, x: 20 }}
                                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="bg-near-black p-8 rounded-t-2xl rounded-bl-2xl max-w-[85%] text-[16px] text-white font-normal shadow-xl relative"
                            >
                                Does this homepage headline match my brand voice? <br />
                                <span className="text-primary-yellow font-bold italic mt-2 block tracking-tight text-[18px]">"The all-in-one project management tool for remote teams."</span>
                            </motion.div>
                        </div>

                        <div className="flex flex-col items-start">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, x: -20 }}
                                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5, duration: 0.5 }}
                                className="bg-white border-l-8 border-primary-yellow p-8 shadow-xl rounded-t-2xl rounded-br-2xl max-w-[90%] text-[16px] text-near-black font-normal leading-[1.6]"
                            >
                                <p className="mb-4">Based on your strategy OS, this headline is too generic. You're not about project management   you're about visibility.</p>
                                <p className="text-[18px] font-bold italic text-near-black mb-4 tracking-tight">Try: "The platform that makes every remote team member feel seen."</p>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: 1 }}
                                    className="flex items-center gap-2 text-[12px] font-bold text-primary-yellow uppercase tracking-widest bg-primary-yellow/5 py-2 px-4 rounded-full inline-block"
                                >
                                    Voice Sync: 98%
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                    <div className="p-8 border-t border-zinc-100 flex items-center gap-6 bg-zinc-50/50 relative z-10">
                        <div className="flex-1 text-[15px] font-semibold text-zinc-400">Ask the engine to refine something...</div>
                        <div className="w-12 h-12 bg-near-black rounded-xl flex items-center justify-center cursor-pointer shadow-lg hover:bg-primary-yellow transition-colors group/send">
                            <Send className="w-5 h-5 text-white group-hover/send:text-near-black" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
