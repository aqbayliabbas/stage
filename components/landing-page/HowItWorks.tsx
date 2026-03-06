"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "@phosphor-icons/react";
import { cn } from "../ui/utils";
import { SectionHeadline } from "../ui/SectionHeadline";

export const HowItWorks = () => {
    const steps = [
        {
            id: "01",
            label: "",
            title: "You answer 13 questions.",
            body: "Not a boring form. A guided conversation built by a senior strategist to draw out what you actually believe about your business   your audience, your reason for existing, and what makes you irreplaceable.",
            visual: (
                <motion.div
                    whileHover={{ y: -10 }}
                    className="bg-warm-cream/10 p-12 rounded-3xl shadow-premium border border-primary-yellow/10 noise relative overflow-hidden"
                >
                    <div className="w-full h-1.5 bg-near-black/5 rounded-full mb-12 overflow-hidden">
                        <motion.div
                            initial={{ x: "-100%" }}
                            whileInView={{ x: "0%" }}
                            transition={{ duration: 2, ease: "easeInOut" }}
                            className="w-1/3 h-full bg-primary-yellow shadow-[0_0_10px_rgba(245,183,49,0.5)]"
                        />
                    </div>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-near-black font-serif text-[28px] leading-tight font-bold mb-10"
                    >
                        "Why did you really start this   beyond revenue?"
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="w-full h-40 bg-white rounded-2xl border border-near-black/5 p-6 shadow-premium group"
                    >
                        <div className="flex gap-1">
                            {[1, 2, 3].map(i => (
                                <motion.div
                                    key={i}
                                    animate={{ opacity: [0.2, 1, 0.2] }}
                                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                                    className="w-1.5 h-1.5 rounded-full bg-primary-yellow"
                                />
                            ))}
                        </div>
                        <p className="mt-4 text-zinc-300 font-bold tracking-widest text-[12px] uppercase">Start typing...</p>
                    </motion.div>
                </motion.div>
            )
        },
        {
            id: "02",
            label: "",
            title: "Stage reads between the lines.",
            body: "Our engine analyzes your answers against the Brand Strategy Framework and identifies exactly what deeper input is needed. It then generates 5–8 questions built specifically for your business. No templates. No shortcuts.",
            visual: (
                <motion.div
                    whileHover={{ y: -5 }}
                    className="grid grid-cols-2 gap-8 perspective-1000 min-h-[400px] items-center"
                >
                    <div className="space-y-6">
                        {[1, 2, 3].map(i => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.2 }}
                                className="p-6 bg-white rounded-2xl text-[13px] text-zinc-600 font-semibold italic shadow-premium border border-zinc-50 leading-relaxed"
                            >
                                "We want to feel like a high-end magazine..."
                            </motion.div>
                        ))}
                    </div>
                    <div className="space-y-6 flex flex-col justify-center">
                        {["Purpose", "Vision", "Voice"].map((text, i) => (
                            <motion.div
                                key={text}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1 + (i * 0.2) }}
                                className="flex items-center gap-4 p-6 bg-mint-green/5 border border-mint-green/10 rounded-2xl text-[12px] font-bold text-near-black tracking-[0.1em] uppercase shadow-sm"
                            >
                                <div className="w-6 h-6 rounded-full bg-mint-green flex items-center justify-center shadow-glow">
                                    <Check className="w-3.5 h-3.5 text-white" />
                                </div>
                                {text}
                            </motion.div>
                        ))}
                        <motion.div
                            animate={{ opacity: [0.5, 1, 0.5], scale: [0.98, 1, 0.98] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="p-6 bg-primary-yellow/10 border border-primary-yellow/10 rounded-2xl text-[12px] font-bold text-near-black tracking-[0.15em] uppercase text-center shadow-sm"
                        >
                            Synthesizing Foundation...
                        </motion.div>
                    </div>
                </motion.div>
            )
        },
        {
            id: "03",
            label: "",
            title: "Your brand strategy writes itself.",
            body: "Stage synthesizes everything you've shared and produces a complete brand strategy document. All 9 pillars. In your language. In minutes.",
            visual: (
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white p-12 rounded-3xl shadow-premium border border-zinc-100 flex flex-col gap-8 relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-yellow/5 rounded-bl-[100px]" />
                    {["Positioning Statement", "Brand Personality", "Tone of Voice"].map((title, i) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.3 }}
                            className="pl-6 border-l-4 border-primary-yellow"
                        >
                            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-zinc-400 mb-4">{title}</p>
                            <div className="space-y-2">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "100%" }}
                                    transition={{ duration: 1, delay: 0.5 + (i * 0.3) }}
                                    className="h-2 w-full bg-zinc-50 rounded-full"
                                />
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "70%" }}
                                    transition={{ duration: 1, delay: 0.7 + (i * 0.3) }}
                                    className="h-2 w-[70%] bg-zinc-50 rounded-full"
                                />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            )
        },
        {
            id: "04",
            label: "",
            title: "Your brand gets sharper every month.",
            body: "Your strategic assistant is always on   answering questions, reviewing copy, generating campaign briefs. Every month a Brand Pulse report keeps your strategy aligned with where your business is actually going.",
            visual: (
                <motion.div
                    whileHover={{ y: -5 }}
                    className="bg-white p-12 rounded-3xl shadow-premium border border-zinc-100 flex flex-col items-center relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-mint-green/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative w-48 h-48 mb-12 flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                            <circle
                                cx="50"
                                cy="50"
                                r="40"
                                stroke="#f4f4f5"
                                strokeWidth="8"
                                fill="transparent"
                            />
                            <motion.circle
                                cx="50"
                                cy="50"
                                r="40"
                                stroke="#2EE89A"
                                strokeWidth="8"
                                fill="transparent"
                                strokeDasharray="251.2"
                                initial={{ strokeDashoffset: 251.2 }}
                                whileInView={{ strokeDashoffset: 251.2 * 0.15 }} // 85% score
                                transition={{ duration: 2, ease: "easeOut" }}
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                            <motion.span
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                                className="font-serif text-[56px] font-bold text-near-black leading-none"
                            >
                                87
                            </motion.span>
                            <span className="text-[11px] font-bold text-mint-green uppercase tracking-[0.2em] mt-2">Score</span>
                        </div>
                    </div>
                    <div className="w-full space-y-4 relative z-10">
                        {[
                            "New Positioning Opportunity detected in Q2",
                            "Update Brand Voice for social media"
                        ].map((text, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1 + (i * 0.3) }}
                                className="p-5 bg-zinc-50/50 rounded-xl text-[12px] font-semibold text-near-black border border-zinc-100 flex items-center gap-4"
                            >
                                <div className="w-2 h-2 rounded-full bg-mint-green shadow-glow" />
                                {text}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )
        }
    ];

    return (
        <section id="how-it-works" className="bg-white py-64 px-6 md:px-12 relative overflow-hidden dots-light">
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-mint-green/5 blur-[120px] rounded-full" />
            <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <SectionHeadline className="lg:text-[86px] leading-[0.9]">From zero clarity to<br />complete strategy OS.<br />In one session.</SectionHeadline>
                </motion.div>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                    className="text-[22px] text-zinc-600 max-w-[640px] font-normal leading-relaxed mt-10"
                >
                    Most founders spend months guessing. Stage turns your intuition into a structured, scalable engine.
                </motion.p>

                <div className="mt-40 space-y-48 relative">
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-primary-yellow/20 hidden md:block"></div>

                    {steps.map((step, i) => (
                        <div key={step.id} className={cn("grid md:grid-cols-2 gap-24 lg:gap-32 items-center", i % 2 !== 0 && "md:flex-row-reverse")}>
                            <motion.div
                                initial={{ opacity: 0, x: i % 2 !== 0 ? 40 : -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8 }}
                                className={cn(i % 2 !== 0 ? "md:order-2" : "md:order-1")}
                            >
                                <div className="relative">
                                    <span className="text-[120px] font-serif font-black text-[#F9DFA8] leading-none absolute -top-12 -left-4 -z-10 opacity-50">{step.id}</span>
                                    <h3 className="text-[36px] font-serif font-bold text-near-black mb-6 tracking-tight mt-4">{step.title}</h3>
                                    <p className="text-[19px] text-zinc-600 leading-[1.8] max-w-[500px] font-normal">{step.body}</p>
                                </div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className={cn(i % 2 !== 0 ? "md:order-1" : "md:order-2")}
                            >
                                {step.visual}
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
