"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Spinner, CheckCircle } from "@phosphor-icons/react"

export default function LoginPage() {
    const [mode, setMode] = useState<"login" | "signup">("login")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)
    const router = useRouter()
    const supabase = createClient()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError(null)
        setSuccess(null)

        if (mode === "login") {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) {
                setError(error.message)
                setLoading(false)
            } else {
                // Check if user has a brand strategy
                const { data: { user } } = await supabase.auth.getUser()
                if (user) {
                    const { data: strategyData } = await supabase
                        .from("brand_strategies")
                        .select("id")
                        .eq("user_id", user.id)
                        .limit(1)
                        .single()

                    if (strategyData) {
                        router.push("/dashboard")
                    } else {
                        router.push("/discovery")
                    }
                    router.refresh()
                }
            }
        } else {
            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: `${window.location.origin}/auth/callback`,
                },
            })

            if (error) {
                setError(error.message)
                setLoading(false)
            } else {
                setSuccess("Check your email for the confirmation link.")
                setLoading(false)
            }
        }
    }

    return (
        <div className="min-h-screen bg-[#F8F5F0] flex items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Soft Ambient Background */}
            <div className="absolute inset-0 z-0 opacity-40">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#f5b731]/10 rounded-full blur-[160px]" />
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-white rounded-full blur-[120px]" />
                <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-white rounded-full blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[460px] bg-white rounded-[40px] p-10 md:p-14 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] relative z-10 border border-black/5"
            >
                <div className="flex flex-col items-center mb-12 text-center">
                    <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-black mb-6">
                        Stage<span className="text-[#f5b731]">.</span>
                    </h1>
                    <p className="font-dm-serif italic text-xl text-zinc-800 max-w-[280px] leading-relaxed">
                        From chaos to brand clarity in one session.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-3">
                        <label className="font-bebas tracking-[1px] text-[11.5px] text-zinc-800 font-semibold ml-1 uppercase">Account Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full h-15 bg-zinc-50 border border-zinc-200 rounded-2xl px-6 font-semibold text-black placeholder:text-zinc-400 focus:bg-white focus:border-[#f5b731] focus:ring-4 focus:ring-[#f5b731]/5 outline-none transition-all"
                            placeholder="name@company.com"
                        />
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between items-center px-1">
                            <label className="font-bebas tracking-[1px] text-[11.5px] text-zinc-800 font-semibold uppercase">Strategic Key</label>
                            {mode === "login" && (
                                <button type="button" className="font-bebas text-[11.5px] tracking-[1px] text-zinc-500 hover:text-[#f5b731] transition-colors uppercase font-semibold">Lost Key?</button>
                            )}
                        </div>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full h-15 bg-zinc-50 border border-zinc-200 rounded-2xl px-6 font-semibold text-black placeholder:text-zinc-400 focus:bg-white focus:border-[#f5b731] focus:ring-4 focus:ring-[#f5b731]/5 outline-none transition-all"
                            placeholder="••••••••"
                        />
                    </div>

                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-[10px] font-black tracking-widest flex items-center gap-3 uppercase"
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                                {error}
                            </motion.div>
                        )}
                        {success && (
                            <motion.div
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                className="p-5 bg-zinc-50 border border-zinc-100 rounded-2xl text-zinc-800 text-sm font-medium flex flex-col items-center text-center gap-4"
                            >
                                <CheckCircle size={32} weight="fill" className="text-[#f5b731]" />
                                <p className="font-bebas tracking-widest uppercase">{success}</p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="pt-6 flex flex-col gap-4">
                        <motion.button
                            whileHover={{ scale: 1.01, y: -2 }}
                            whileTap={{ scale: 0.99 }}
                            type="submit"
                            disabled={loading}
                            className="w-full h-16 bg-[#0a0a0b] text-white font-bebas tracking-[1px] text-[15px] font-semibold rounded-2xl shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] hover:bg-[#1a1a1c] transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
                        >
                            {loading ? <Spinner className="animate-spin" size={24} /> : (
                                <>
                                    <span>Access Strategy</span>
                                    <ArrowRight weight="bold" size={18} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </motion.button>

                        <div className="flex items-center gap-4 py-2 opacity-40">
                            <div className="flex-1 h-[1px] bg-zinc-300" />
                            <span className="font-bebas text-[11.5px] text-zinc-600 font-semibold tracking-[1.5px]">OR</span>
                            <div className="flex-1 h-[1px] bg-zinc-300" />
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                setMode(mode === "login" ? "signup" : "login")
                                setError(null)
                                setSuccess(null)
                            }}
                            className="w-full h-16 bg-white border-2 border-zinc-100 text-[#0a0a0b] font-bebas tracking-[1px] text-xs rounded-2xl hover:border-zinc-200 active:scale-[0.98] transition-all uppercase font-semibold"
                        >
                            {mode === "login" ? "Request Access" : "Back to Registry"}
                        </button>
                    </div>
                </form>

                <div className="mt-14 pt-8 border-t border-zinc-100 text-center flex flex-col items-center gap-2">
                    <p className="font-bebas text-zinc-500 text-[11.5px] tracking-[1.5px] font-semibold uppercase">
                        Built for founders // Driven by strategy
                    </p>
                    <div className="w-1.5 h-1px bg-zinc-200 rounded-full" />
                </div>
            </motion.div>
        </div>
    )
}
