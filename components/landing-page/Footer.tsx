import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

export const Footer = () => {
    return (
        <footer className="bg-primary-yellow pt-32 pb-12 px-6 md:px-12 relative overflow-hidden dots-light text-near-black">
            <div className="max-w-[1400px] mx-auto relative z-10">
                {/* Top Section: Logo and CTAs */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
                    <div className="flex items-center">
                        <div className="text-[32px] font-serif font-bold tracking-tighter leading-none">Stage</div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="px-8 py-3.5 rounded-full border border-near-black font-bold uppercase text-[12px] tracking-widest hover:bg-near-black hover:text-primary-yellow transition-all">
                            Talk to strategy
                        </button>
                        <button className="px-8 py-3.5 rounded-full bg-near-black text-white font-bold uppercase text-[12px] tracking-widest hover:bg-zinc-800 transition-all flex items-center gap-3">
                            Start Build <ArrowRight weight="bold" className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Tagline */}
                <h2 className="text-[32px] md:text-[56px] font-sans font-black uppercase leading-[0.9] tracking-tighter mb-16 max-w-[800px]">
                    The thinking engine for the next generation of founders.
                </h2>

                {/* Navigation Row */}
                <div className="flex flex-wrap items-center gap-x-12 gap-y-6 mb-32 text-[14px] font-bold uppercase tracking-widest">
                    {["Process", "Features", "Pricing", "Founders", "Manifesto", "Contact"].map(link => (
                        <a key={link} href="#" className="hover:opacity-60 transition-opacity">{link}</a>
                    ))}
                </div>

                {/* Massive Bottom Wordmark */}
                <div className="relative mb-12">
                    <h1 className="text-[18vw] font-serif font-bold leading-none tracking-tighter select-none -mb-4 md:-mb-10 text-near-black transform -translate-x-[2%]">
                        Stage
                    </h1>
                </div>

                {/* Bottom Meta */}
                <div className="flex justify-between items-center text-[12px] font-bold uppercase tracking-widest border-t border-near-black/10 pt-12">
                    <p>© 2025 Stage — Brand Strategy</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:opacity-60 transition-opacity">Privacy Policy</a>
                        <a href="#" className="hover:opacity-60 transition-opacity">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
