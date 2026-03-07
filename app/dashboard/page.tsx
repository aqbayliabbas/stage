"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
    Sparkle,
    CheckCircle,
    Clock,
    FileText,
    ArrowRight,
    ChartBar,
    CalendarBlank,
    Palette,
    CircleDashed,
    DotsThreeVertical,
    Lock
} from "@phosphor-icons/react"
import Link from "next/link"
import { cn } from "@/components/ui/utils"

export default function DashboardOverview() {
    const [user, setUser] = useState<any>(null)
    const [strategy, setStrategy] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()
    const supabase = createClient()

    useEffect(() => {
        async function getData() {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) {
                router.push("/login")
                return
            }
            setUser(user)

            const { data: strategyData } = await supabase
                .from("brand_strategies")
                .select("*")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false })
                .limit(1)
                .single()

            setStrategy(strategyData)
            setLoading(false)
        }
        getData()
    }, [supabase, router])

    if (loading) return (
        <div className="p-12 space-y-8 animate-pulse">
            <div className="h-10 w-48 bg-zinc-100 rounded-lg" />
            <div className="h-32 bg-zinc-100 rounded-3xl" />
            <div className="grid grid-cols-3 gap-8">
                <div className="col-span-2 h-96 bg-zinc-100 rounded-[32px]" />
                <div className="h-96 bg-zinc-100 rounded-[32px]" />
            </div>
        </div>
    )

    const isComplete = !!strategy
    const firstName = user?.email?.split('@')[0] || "Founder"

    return (
        <div className="p-12 max-w-[1400px] mx-auto space-y-16">

            {/* 1.1 Welcome Bar */}
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-[36px] font-serif font-bold text-zinc-900 tracking-tight mb-2">
                        Good morning, {firstName.charAt(0).toUpperCase() + firstName.slice(1)}
                    </h1>
                    <div className="flex items-center gap-3">
                        <span className="text-[15px] text-zinc-500 font-medium">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-zinc-200" />
                        <span className="text-[13px] font-semibold text-zinc-900">{strategy?.business_name || "New Venture"}</span>
                    </div>
                </div>
                {!isComplete && (
                    <Link href="/discovery">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-6 py-3 bg-zinc-900 text-white text-[14px] font-semibold rounded-xl shadow-lg transition-all"
                        >
                            Complete your strategy
                        </motion.button>
                    </Link>
                )}
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* 1.3 Strategy Document Card */}
                <div className="lg:col-span-8 space-y-12">
                    <div className="bg-white border border-zinc-100 rounded-[40px] p-12 shadow-sm relative overflow-hidden group">
                        <div className="relative z-10">
                            <h2 className="text-[56px] font-serif font-bold text-zinc-900 leading-[1.1] mb-6">
                                {strategy?.business_name || "Your New Brand"}
                            </h2>
                            <p className="text-zinc-600 text-[20px] max-w-[540px] font-medium leading-relaxed mb-12">
                                {isComplete
                                    ? "Your core identity is synthesized. Ready to be used across all touchpoints."
                                    : "Let's finish the discovery session to unveil your strategic positioning."
                                }
                            </p>

                            {isComplete ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-10 mb-12 border-y border-zinc-100">
                                    {[
                                        { label: "Mission", content: strategy.mission_statement || "To empower visionary builders..." },
                                        { label: "Persona", content: strategy.persona_name || "Venture-backed builders..." },
                                        { label: "Voice", content: strategy.tone_personality || "Surgical, Direct, Elevated..." }
                                    ].map((s, i) => (
                                        <div key={i} className="space-y-3">
                                            <h4 className="text-[13px] font-bold text-zinc-400">{s.label}</h4>
                                            <p className="text-[16px] font-semibold text-zinc-900 leading-snug">"{s.content}"</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="py-20 flex flex-col items-center justify-center bg-zinc-50 border border-dashed border-zinc-200 rounded-3xl mb-12">
                                    <Lock size={32} className="text-zinc-300 mb-4" />
                                    <p className="text-zinc-400 text-[15px] font-semibold">Analysis Pending</p>
                                </div>
                            )}

                            <div className="flex items-center gap-4">
                                <Link href={isComplete ? "/dashboard/strategy" : "/discovery"}>
                                    <button className="px-8 py-4 bg-zinc-900 text-white text-[14px] font-semibold rounded-2xl flex items-center gap-3 hover:bg-zinc-800 transition-all">
                                        {isComplete ? "View Full Strategy" : "Launch Discovery"}
                                        <ArrowRight weight="bold" />
                                    </button>
                                </Link>
                                {isComplete && (
                                    <button className="px-8 py-4 bg-white border border-zinc-200 text-zinc-900 text-[14px] font-semibold rounded-2xl hover:bg-zinc-50 transition-all">
                                        Export PDF
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* 1.6 Visual Identity Request Banner */}
                    {isComplete && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-zinc-900 rounded-[32px] p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-white shadow-2xl"
                        >
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                                    <Palette size={32} weight="fill" className="text-zinc-400" />
                                </div>
                                <div>
                                    <h3 className="text-[26px] font-serif font-bold text-white mb-2 leading-none">Visual Identity</h3>
                                    <p className="text-zinc-400 text-[16px] font-medium">Ready to translate your strategy into design?</p>
                                </div>
                            </div>
                            <button className="whitespace-nowrap px-8 py-4 bg-white text-zinc-900 text-[14px] font-bold rounded-xl hover:bg-zinc-100 transition-all">
                                Request Identity
                            </button>
                        </motion.div>
                    )}
                </div>

                {/* Right Column: 1.4 Stats & 1.5 Activity */}
                <div className="lg:col-span-4 space-y-12">
                    <div className="bg-white border border-zinc-100 rounded-[40px] p-10 shadow-sm">
                        <div className="space-y-10">
                            <div>
                                <div className="text-[56px] font-serif font-bold text-zinc-900 leading-none mb-2">
                                    {isComplete ? "100%" : "25%"}
                                </div>
                                <div className="text-[14px] font-bold text-zinc-400">Strategy Progress</div>
                            </div>

                            <div className="h-px bg-zinc-50" />

                            <div>
                                <div className="text-[28px] font-serif font-bold text-zinc-900 leading-none mb-3">
                                    Not Booked
                                </div>
                                <div className="text-[14px] font-bold text-zinc-400 mb-6">Strategy Call</div>
                                <button className="w-full py-4 bg-zinc-50 hover:bg-zinc-900 hover:text-white text-zinc-500 text-[13px] font-bold rounded-2xl transition-all">
                                    Book Session
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border border-zinc-100 rounded-[40px] p-10 shadow-sm flex-1">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-[20px] font-serif font-bold text-zinc-900">Activity</h3>
                        </div>

                        <div className="space-y-8">
                            {[
                                { type: "strategy", label: "Strategy Generated", time: "Just now", icon: FileText, color: "text-zinc-900" },
                                { type: "login", label: "Dashboard Access", time: "1 hour ago", icon: Sparkle, color: "text-zinc-900" },
                                { type: "signup", label: "Account Created", time: "Yesterday", icon: CheckCircle, color: "text-green-600" }
                            ].map((item, i) => {
                                const Icon = item.icon
                                return (
                                    <div key={i} className="flex gap-5 relative group">
                                        <div className={cn(
                                            "w-8 h-8 rounded-full flex items-center justify-center bg-zinc-50",
                                            item.color
                                        )}>
                                            <Icon size={16} weight="fill" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[15px] font-bold text-zinc-900 tracking-tight leading-snug">{item.label}</span>
                                            <span className="text-[13px] font-medium text-zinc-400">{item.time}</span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
