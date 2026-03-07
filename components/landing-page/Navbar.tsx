"use client";

import React, { useState, useEffect } from "react";
import { List as Menu, Sparkle } from "@phosphor-icons/react";
import { cn } from "../ui/utils";
import { Button } from "../ui/Button";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [user, setUser] = useState<any>(null);
    const supabase = createClient();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);

        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
        };
        getUser();

        return () => window.removeEventListener("scroll", handleScroll);
    }, [supabase]);

    return (
        <nav
            className={cn(
                "fixed top-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 px-10 py-5 flex items-center justify-between rounded-2xl",
                scrolled ? "w-[90%] md:w-[1000px] bg-white/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/20" : "w-[95%] md:w-[1240px] bg-transparent"
            )}
        >
            <div className="flex items-center gap-2">
                <Sparkle size={24} weight="fill" className="text-[#f5b731]" />
                <div className="text-[32px] font-serif font-bold tracking-tighter leading-none">Stage</div>
            </div>

            <div className="hidden md:flex items-center gap-10 text-[11px] font-bold text-[#0a0a0b] uppercase tracking-[0.2em]">
                <a href="#how-it-works" className="hover:text-[#f5b731] transition-colors">Process</a>
                <a href="#features" className="hover:text-[#f5b731] transition-colors">Features</a>
                <a href="#pricing" className="hover:text-[#f5b731] transition-colors">Plans</a>
                <a href="#for-founders" className="hover:text-[#f5b731] transition-colors">Founders</a>
            </div>

            <div className="flex items-center gap-6">
                {!user ? (
                    <Link href="/login">
                        <Button className="px-8 py-3.5 text-[13px] uppercase tracking-widest bg-[#f5b731] text-white shadow-glow font-bold border-none hover:bg-[#f5b731]/90">Start Build</Button>
                    </Link>
                ) : (
                    <Link href="/discovery">
                        <Button className="px-8 py-3.5 text-[13px] uppercase tracking-widest bg-near-black text-white font-bold border-none hover:bg-near-black/90">Dashboard</Button>
                    </Link>
                )}
                <button className="md:hidden">
                    <Menu className="w-6 h-6 text-[#0a0a0b]" />
                </button>
            </div>
        </nav>
    );
};
