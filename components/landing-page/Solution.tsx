"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

export const Solution = () => {
    const cards = [
        {
            label: "01",
            title: "Dynamic discovery.",
            body: "Guided sessions designed by senior strategists   engineered to pull out what you actually believe about your business, audience, and vision."
        },
        {
            label: "02",
            title: "Human Intelligence.",
            body: "AI carries the methodology, but practitioners scale the thinking. We don't replace the strategist   we give every founder access to one."
        },
        {
            label: "03",
            title: "Radical Clarity.",
            body: "No jargon. No fluff. Just the exact 9 pillars you need to move forward with confidence. Delivered in minutes, not weeks."
        }
    ];

    return (
        <section id="features" className="bg-near-black py-48 md:py-64 px-6 md:px-12 text-white relative overflow-hidden dots-dark">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-yellow/5 blur-[150px] rounded-full -z-0" />
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-mint-green/5 blur-[200px] rounded-full -z-0" />

            <div className="max-w-[1400px] mx-auto relative z-10 text-center md:text-left">
                <div className="grid lg:grid-cols-[1fr_500px] gap-20 items-end mb-32">
                    <motion.h2
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-[64px] md:text-[96px] lg:text-[110px] font-serif font-bold leading-[0.85] tracking-tight"
                    >
                        Strategy first.<br />Always.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                        className="text-[20px] text-zinc-400 max-w-[500px] leading-[1.6] font-sans font-normal"
                    >
                        Stage is a brand operating system that asks the questions you've never been asked   and builds the brand foundation you've always needed.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-3 gap-10">
                    {cards.map((card, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: i * 0.15, duration: 0.8 }}
                            className="bg-[#151516] border border-white/10 p-12 rounded-3xl hover:border-primary-yellow/40 transition-all group relative overflow-hidden shadow-2xl"
                        >
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/5 to-transparent group-hover:via-primary-yellow/50 transition-colors" />
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-yellow/10 opacity-0 group-hover:opacity-100 transition-opacity blur-3xl" />
                            <p className="text-[14px] font-bold text-primary-yellow tracking-[0.25em] uppercase mb-10">{card.label}</p>
                            <h3 className="text-[36px] font-serif font-bold mb-8 tracking-tight">{card.title}</h3>
                            <p className="text-[17px] text-zinc-400 leading-[1.7] font-sans font-normal">{card.body}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="mt-24 text-center"
                >
                    <a href="#how-it-works" className="text-white font-bold uppercase text-[12px] tracking-[0.25em] flex items-center justify-center gap-4 hover:text-primary-yellow transition-colors bg-white/5 hover:bg-white/10 py-6 px-12 rounded-xl inline-flex border border-white/10 shadow-lg group">
                        See the strategy OS components
                        <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                            <ArrowRight className="w-5 h-5" />
                        </motion.span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};
