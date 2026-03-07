"use client"

import React, { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
    House,
    FileText,
    ChatCircleDots,
    ChartLineUp,
    Phone,
    Gear,
    SignOut,
    Plus,
    Lock,
    Sparkle
} from "@phosphor-icons/react"
import { cn } from "@/components/ui/utils"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const [user, setUser] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [strategyComplete, setStrategyComplete] = useState(false)
    const router = useRouter()
    const pathname = usePathname()
    const supabase = createClient()

    useEffect(() => {
        async function checkUser() {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) {
                router.push("/login")
                return
            }
            setUser(user)

            // Check if strategy is complete
            const { data: strategies } = await supabase
                .from("brand_strategies")
                .select("id")
                .eq("user_id", user.id)
                .limit(1)

            setStrategyComplete(!!strategies && strategies.length > 0)
            setLoading(false)
        }
        checkUser()
    }, [supabase, router])

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.push("/login")
    }

    if (loading) return null

    const navItems = [
        { label: "Overview", icon: House, href: "/dashboard", locked: false },
        { label: "Brand Strategy", icon: FileText, href: "/dashboard/strategy", locked: !strategyComplete },
        { label: "AI Assistant", icon: ChatCircleDots, href: "/dashboard/assistant", locked: !strategyComplete },
        { label: "Brand Pulse", icon: ChartLineUp, href: "/dashboard/pulse", locked: false, comingSoon: true },
        { label: "Strategy Calls", icon: Phone, href: "/dashboard/calls", locked: false, comingSoon: true },
        { label: "Settings", icon: Gear, href: "/dashboard/settings", locked: false },
    ]

    const isStrategyPage = pathname === "/dashboard/strategy"
    const isAssistantPage = pathname === "/dashboard/assistant"

    return (
        <div className="flex h-screen overflow-hidden bg-[#fafafa]">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-zinc-100 flex flex-col h-full z-50">
                <div className="px-8 py-10">
                    <Link href="/dashboard" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 bg-[#f5b731] rounded-xl flex items-center justify-center shadow-glow group-hover:scale-105 transition-all">
                            <Sparkle size={20} weight="fill" className="text-white" />
                        </div>
                        <span className="text-[24px] font-serif font-bold tracking-tighter text-[#0a0a0b]">Stage</span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href

                        return (
                            <div key={item.label} className="relative group/nav">
                                {item.locked || item.comingSoon ? (
                                    <div className="flex items-center justify-between px-4 py-3 rounded-xl text-zinc-300 cursor-not-allowed transition-all">
                                        <div className="flex items-center gap-3">
                                            <Icon size={20} weight={isActive ? "fill" : "regular"} />
                                            <span className="text-[15px] font-medium tracking-tight text-zinc-300">{item.label}</span>
                                        </div>
                                        {item.comingSoon ? (
                                            <span className="text-[10px] font-bold text-zinc-300 px-2 py-0.5 rounded-full border border-zinc-100">Soon</span>
                                        ) : (
                                            <Lock size={14} className="opacity-40" />
                                        )}
                                    </div>
                                ) : (
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                                            isActive
                                                ? "bg-zinc-900 text-white shadow-lg"
                                                : "text-zinc-600 hover:bg-zinc-100/60 hover:text-zinc-900"
                                        )}
                                    >
                                        <Icon size={20} weight={isActive ? "fill" : "regular"} />
                                        <span className="text-[15px] font-medium tracking-tight">{item.label}</span>
                                        {isActive && (
                                            <motion.div
                                                layoutId="active-pill"
                                                className="absolute left-0 w-1 h-6 bg-[#f5b731] rounded-full hidden"
                                            />
                                        )}
                                    </Link>
                                )}
                            </div>
                        )
                    })}
                </nav>

                <div className="p-6 border-t border-zinc-50">
                    <div className="flex items-center gap-3 px-2">
                        <div className="w-9 h-9 rounded-full bg-zinc-900 flex items-center justify-center text-[13px] font-bold text-white shadow-sm">
                            {user?.email?.[0].toUpperCase()}
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="text-[14px] font-semibold text-zinc-900 truncate">
                                {user?.email?.split('@')[0]}
                            </span>
                            <span className="text-[11px] text-zinc-400 font-medium">Founder Plan</span>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 mt-6 px-4 py-2 w-full text-zinc-400 hover:text-zinc-900 transition-colors group"
                    >
                        <SignOut size={18} />
                        <span className="text-[13px] font-semibold">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-[#fafafa] relative h-full">
                {children}
            </main>
        </div>
    )
}
