"use client"

import { Phone, CalendarBlank } from "@phosphor-icons/react"

export default function CallsPage() {
    return (
        <div className="h-full flex flex-col items-center justify-center p-12 text-center bg-[#fafafa]">
            <div className="w-24 h-24 bg-white rounded-3xl border border-zinc-100 flex items-center justify-center shadow-sm mb-8">
                <Phone size={40} className="text-zinc-200" />
            </div>
            <h1 className="text-[32px] font-serif font-bold text-near-black tracking-tight mb-4">Strategy Calls</h1>
            <p className="text-zinc-400 text-[18px] max-w-[440px] font-medium leading-relaxed mb-12">
                Monthly 1:1 strategy calls with our senior advisors will be available soon for all Founder Plan members.
            </p>
            <div className="px-6 py-3 bg-zinc-50 border border-zinc-100 text-zinc-300 text-[11px] font-black uppercase tracking-[0.2em] rounded-full">
                Booking Portal Launching Soon
            </div>
        </div>
    )
}
