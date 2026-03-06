"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";

export const PainStatement = () => {
    return (
        <section className="bg-white py-64 px-6 text-center overflow-hidden dots-light">
            <div className="max-w-[1400px] mx-auto relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[56px] md:text-[80px] lg:text-[100px] font-serif font-bold leading-[0.9] text-near-black mb-20 tracking-tighter"
                >
                    You have a name.<br />
                    You still don't have a<br />
                    <span className="hand-underline decoration-primary-yellow italic underline-offset-8">reason</span> why they'll choose you.
                </motion.h2>

                <div className="text-[22px] text-zinc-600 leading-[1.8] max-w-[800px] mx-auto space-y-12">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                        className="font-normal italic"
                    >
                        "Most founders skip strategy because it feels too slow or too expensive. They launch on guesswork, write copy that sounds like a template, and wonder why growth feels like an uphill battle."
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.6, ease: "backOut" }}
                        className="text-[28px] font-bold text-near-black tracking-tight"
                    >
                        Inconsistency kills credibility. <span className="underline decoration-primary-yellow decoration-8 underline-offset-12">Clarity is your only edge.</span>
                    </motion.p>
                </div>
            </div>
        </section>
    );
};
