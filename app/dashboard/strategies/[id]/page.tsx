"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Sparkle, ArrowLeft, SignOut, Spinner } from "@phosphor-icons/react"
import Link from "next/link"
import { BrandStrategySlides } from "@/components/BrandStrategySlides"

export default function StrategyPage() {
    const { id } = useParams()
    const router = useRouter()
    const [strategy, setStrategy] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        async function getData() {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) {
                router.push("/login")
                return
            }

            const { data, error } = await supabase
                .from("brand_strategies")
                .select("*")
                .eq("id", id)
                .single()

            if (error || !data) {
                router.push("/dashboard")
                return
            }

            setStrategy(data)
            setLoading(false)
        }
        getData()
    }, [supabase, id, router])

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.push("/login")
    }

    if (loading) return (
        <div className="min-h-screen bg-white flex items-center justify-center">
            <Spinner className="animate-spin text-[#f5b731]" size={32} />
        </div>
    )

    return (
        <div className="min-h-screen bg-white flex flex-col">
            {/* Minimal Header */}
            <header className="px-8 py-5 bg-white border-b border-zinc-100 flex items-center justify-between sticky top-0 z-[100]">
                <div className="flex items-center gap-6">
                    <Link href="/dashboard" className="text-zinc-400 hover:text-[#0a0a0b] transition-colors">
                        <ArrowLeft size={20} weight="bold" />
                    </Link>
                    <div className="flex items-center gap-2">
                        <Sparkle size={18} weight="fill" className="text-[#f5b731]" />
                        <span className="text-[14px] font-bold uppercase tracking-[0.2em] text-[#0a0a0b]">{strategy.business_name}</span>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className="text-[11px] font-bold uppercase tracking-widest text-zinc-400 hover:text-[#0a0a0b] transition-colors"
                >
                    Logout
                </button>
            </header>

            <main className="flex-1 overflow-y-auto px-4 md:px-0">
                <div className="max-w-[1240px] mx-auto py-12 md:py-24">
                    <BrandStrategySlides
                        businessName={strategy.business_name}
                        documentContent={strategy.strategy_content}
                    />
                </div>
            </main>
        </div>
    )
}
