"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
    Sparkle,
    DownloadSimple,
    ArrowsClockwise,
    ShareNetwork,
    FileText,
    PencilSimple,
    Copy,
    ArrowRight,
    House
} from "@phosphor-icons/react"
import Link from "next/link"
import { BrandStrategySlides } from "@/components/BrandStrategySlides"

export default function StrategyPage() {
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

            const { data } = await supabase
                .from("brand_strategies")
                .select("*")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false })
                .limit(1)
                .single()

            if (!data) {
                router.push("/dashboard")
                return
            }
            setStrategy(data)
            setLoading(false)
        }
        getData()
    }, [supabase, router])

    if (loading) return null

    return (
        <div className="flex flex-col h-full bg-white relative overflow-hidden">
            <div className="flex-1 h-full overflow-hidden">
                <BrandStrategySlides
                    businessName={strategy.business_name}
                    documentContent={strategy.strategy_content}
                />
            </div>
        </div>
    )
}
