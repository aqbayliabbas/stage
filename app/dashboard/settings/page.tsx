"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { motion } from "framer-motion"
import {
    User,
    CreditCard,
    Bell,
    Article,
    SignOut,
    ShieldCheck,
    CheckCircle,
    ArrowRight
} from "@phosphor-icons/react"
import { cn } from "@/components/ui/utils"

export default function SettingsPage() {
    const [user, setUser] = useState<any>(null)
    const supabase = createClient()

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        getUser()
    }, [supabase])

    return (
        <div className="p-12 max-w-[1200px] mx-auto space-y-12">

            <header>
                <h1 className="text-[32px] font-serif font-bold text-near-black tracking-tight mb-2">Settings</h1>
                <p className="text-zinc-400 font-medium">Manage your brand profile and strategic preferences.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                <nav className="space-y-2">
                    {[
                        { label: "Profile", icon: User },
                        { label: "Billing", icon: CreditCard },
                        { label: "Notifications", icon: Bell },
                        { label: "Discovery Data", icon: Article },
                        { label: "Security", icon: ShieldCheck }
                    ].map((item, i) => (
                        <button key={i} className={cn(
                            "w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-[14px] font-bold uppercase tracking-tight transition-all",
                            i === 0 ? "bg-white border border-zinc-100 text-near-black shadow-sm" : "text-zinc-400 hover:text-near-black hover:bg-zinc-50"
                        )}>
                            <item.icon size={20} weight={i === 0 ? "fill" : "regular"} />
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="lg:col-span-3 space-y-12">
                    {/* 6.1 Profile Settings */}
                    <section className="bg-white border border-zinc-100 rounded-[32px] p-10 shadow-sm space-y-10">
                        <h3 className="text-[20px] font-serif font-bold text-near-black">Profile Settings</h3>
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-zinc-300 uppercase tracking-widest ml-1">Account Email</label>
                                <div className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-xl px-6 flex items-center text-zinc-400 font-medium select-none">
                                    {user?.email}
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-zinc-300 uppercase tracking-widest ml-1">Business Name</label>
                                <input className="w-full h-14 bg-white border border-zinc-100 rounded-xl px-6 font-bold text-near-black placeholder:text-zinc-100 focus:border-[#f5b731] transition-all outline-none" placeholder="Your Brand" />
                            </div>
                        </div>
                        <button className="px-8 h-12 bg-near-black text-white text-[11px] font-black uppercase tracking-widest rounded-xl hover:scale-[1.02] transition-all">
                            Save Profile
                        </button>
                    </section>

                    {/* 6.2 Subscription & Billing */}
                    <section className="bg-white border border-zinc-100 rounded-[32px] p-10 shadow-sm space-y-10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8">
                            <CheckCircle size={120} weight="fill" className="text-green-500 opacity-[0.03]" />
                        </div>
                        <div className="flex items-center justify-between">
                            <h3 className="text-[20px] font-serif font-bold text-near-black">Subscription & Billing</h3>
                            <span className="px-4 py-1.5 bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-green-100">Active Account</span>
                        </div>
                        <div className="flex items-center justify-between p-8 bg-zinc-50 rounded-2xl">
                            <div>
                                <span className="text-[11px] font-black text-zinc-300 uppercase tracking-widest block mb-2">Current Plan</span>
                                <span className="text-[22px] font-serif font-bold text-near-black">Founder Strategy · $99 /mo</span>
                            </div>
                            <button className="text-[11px] font-black text-[#f5b731] uppercase tracking-widest border-b-2 border-transparent hover:border-[#f5b731] transition-all">Manage Plan</button>
                        </div>
                        <div className="flex items-center justify-between pt-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-10 bg-zinc-50 rounded-lg flex items-center justify-center border border-zinc-100">
                                    <span className="text-[10px] font-black text-zinc-400">VISA</span>
                                </div>
                                <span className="text-zinc-500 font-bold text-[14px]">Ending in 4242 · Exp 12/28</span>
                            </div>
                            <button className="text-red-400 text-[11px] font-black uppercase tracking-widest hover:text-red-600 transition-all">Cancel Subscription</button>
                        </div>
                    </section>

                    {/* 6.4 Discovery Data */}
                    <section className="bg-white border border-zinc-100 rounded-[32px] p-10 shadow-sm space-y-10">
                        <div className="flex justify-between items-start">
                            <div className="space-y-2">
                                <h3 className="text-[20px] font-serif font-bold text-near-black">Discovery Data</h3>
                                <p className="text-zinc-400 text-[14px] font-medium leading-relaxed">These core answers define your brand strategy logic.</p>
                            </div>
                            <button className="px-6 h-11 bg-zinc-50 text-zinc-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:text-near-black hover:bg-zinc-100 transition-all">
                                Edit All
                            </button>
                        </div>
                        <div className="space-y-4">
                            {[
                                { q: "Business Name", a: "The Venture Build" },
                                { q: "Core Problem", a: "Inefficiency in deep-tech scaling" },
                                { q: "Target Market", a: "Pre-seed European founders" }
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col gap-2 p-6 border border-zinc-50 rounded-2xl group hover:border-[#f5b731]/30 transition-all">
                                    <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">{item.q}</span>
                                    <div className="flex justify-between items-center">
                                        <p className="font-bold text-near-black truncate max-w-[80%" >{item.a}</p>
                                        <button className="text-[#f5b731] opacity-0 group-hover:opacity-100 transition-all"><ArrowRight weight="bold" /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}
