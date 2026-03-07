"use client"

import { ChartLineUp, AppWindow } from "@phosphor-icons/react"

export default function PulsePage() {
    return (
        <div className="h-full flex flex-col items-center justify-center p-12 text-center bg-[#fafafa]">
            <div className="w-24 h-24 bg-white rounded-3xl border border-zinc-100 flex items-center justify-center shadow-sm mb-8">
                <ChartLineUp size={40} className="text-zinc-200" />
            </div>
            <h1 className="text-[32px] font-serif font-bold text-near-black tracking-tight mb-4">Brand Pulse</h1>
            <p className="text-zinc-400 text-[18px] max-w-[400px] font-medium leading-relaxed mb-12">
                We're currently training the strategic engine for Monthly Brand Pulse reports.
            </p>
            <div className="px-6 py-3 bg-zinc-50 border border-zinc-100 text-zinc-300 text-[11px] font-black uppercase tracking-[0.2em] rounded-full">
                Coming Summer 2026
            </div>
        </div>
    )
}
