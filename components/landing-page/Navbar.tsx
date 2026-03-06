"use client";

import React, { useState, useEffect } from "react";
import { List as Menu } from "@phosphor-icons/react";
import { cn } from "../ui/utils";
import { Button } from "../ui/Button";

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 px-10 py-5 flex items-center justify-between rounded-2xl",
                scrolled ? "w-[90%] md:w-[1000px] bg-white/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/20" : "w-[95%] md:w-[1240px] bg-transparent"
            )}
        >
            <div className="flex items-center">
                <div className="text-[32px] font-serif font-bold tracking-tighter leading-none">Stage</div>
            </div>

            <div className="hidden md:flex items-center gap-10 text-[11px] font-bold text-near-black uppercase tracking-[0.2em]">
                <a href="#how-it-works" className="hover:text-primary-yellow transition-colors">Process</a>
                <a href="#features" className="hover:text-primary-yellow transition-colors">Features</a>
                <a href="#pricing" className="hover:text-primary-yellow transition-colors">Plans</a>
                <a href="#for-founders" className="hover:text-primary-yellow transition-colors">Founders</a>
            </div>

            <div className="flex items-center gap-6">
                <button className="text-[11px] text-zinc-500 font-bold uppercase tracking-[0.2em] hover:text-near-black transition-colors hidden sm:block">Sign in</button>
                <Button className="px-8 py-3.5 text-[13px] uppercase tracking-widest shadow-glow font-bold">Start Build</Button>
                <button className="md:hidden">
                    <Menu className="w-6 h-6 text-near-black" />
                </button>
            </div>
        </nav>
    );
};
