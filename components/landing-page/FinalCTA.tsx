"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { SignUpButton } from "@clerk/nextjs";

export const FinalCTA = () => {
    return (
        <section className="bg-near-black py-64 px-6 md:px-12 relative overflow-hidden text-center mx-6 md:mx-12 mb-12 rounded-3xl dots-dark">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
                <motion.div
                    animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.2, 1] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-primary-yellow/15 blur-[150px] rounded-full"
                />
                <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-mint-green/5 blur-[120px] rounded-full" />
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-[64px] md:text-[96px] lg:text-[120px] font-serif font-bold text-white leading-[0.9] mb-10 tracking-tight"
                >
                    The clearest brand<br />
                    wins the room. <span className="hand-underline decoration-primary-yellow italic text-primary-yellow font-normal">Now it's your turn.</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="flex flex-col items-center gap-10"
                >
                    <SignUpButton forceRedirectUrl="/discovery">
                        <Button className="px-20 py-8 text-[22px] uppercase tracking-widest font-bold shadow-glow hover:bg-primary-yellow/90 bg-primary-yellow text-near-black border-none">Initialize Final Build</Button>
                    </SignUpButton>
                </motion.div>
            </div>
        </section>
    );
};
