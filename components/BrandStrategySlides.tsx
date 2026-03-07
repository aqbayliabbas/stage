"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DownloadSimple, Sparkle, Spinner, CaretLeft, CaretRight, CheckCircle, XCircle, CircleNotch } from "@phosphor-icons/react";
import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";

interface SlideData {
    number: string;
    sectionLabel: string;
    type: "cover" | "intro" | "mission" | "vision" | "truth" | "values" | "persona" | "problem" | "positioning" | "messaging" | "voice" | "archetype" | "design" | "closing";
    title?: string | React.ReactNode;
    subtitle?: string;
    description?: string;
    leadText?: string;
    bodyText?: string;
    stats?: { label: string; value: string }[];
    list?: { title: string; desc: string; num?: string }[];
    extra?: any;
}

interface BrandStrategySlidesProps {
    businessName: string;
    documentContent: string;
}

const COLORS = {
    ink: "#1A1A1A",      // Dark Charcoal
    charcoal: "#2D2D2D",
    zinc: "#71717A",
    cream: "#F8F5F0",    // Rich Off-White
    sand: "#E5E1D8",
    white: "#FFFFFF",
    accent: "#1A1A1A",   // Neutral accent (black)
};

export const BrandStrategySlides = ({ businessName, documentContent }: BrandStrategySlidesProps) => {
    const [activeSlide, setActiveSlide] = useState(0);
    const [slides, setSlides] = useState<SlideData[]>([]);

    const [isExporting, setIsExporting] = useState(false);
    const exportRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const parsed = parseDocument(documentContent, businessName);
        setSlides(parsed);
    }, [documentContent, businessName]);

    const nextSlide = () => setActiveSlide(prev => (prev + 1) % slides.length);
    const prevSlide = () => setActiveSlide(prev => (prev - 1 + slides.length) % slides.length);

    const handleExport = async () => {
        if (isExporting || !exportRef.current) return;
        setIsExporting(true);

        try {
            // Give the browser a moment to ensure fonts are ready
            await new Promise(resolve => setTimeout(resolve, 500));

            const pdf = new jsPDF("l", "px", [1920, 1080]);
            const elements = exportRef.current.children;

            for (let i = 0; i < elements.length; i++) {
                const element = elements[i] as HTMLElement;

                // Temporarily make the element visible for capture but keep it off-screen
                element.style.visibility = "visible";
                element.style.position = "relative";

                const canvas = await html2canvas(element, {
                    scale: 1, // High base res in the container already
                    useCORS: true,
                    backgroundColor: "#0D1F0F",
                    width: 1920,
                    height: 1080,
                    windowWidth: 1920,
                    windowHeight: 1080,
                    logging: false
                });

                const imgData = canvas.toDataURL("image/jpeg", 0.95);

                if (i > 0) pdf.addPage([1920, 1080], "l");
                pdf.setPage(i + 1);
                pdf.addImage(imgData, "JPEG", 0, 0, 1920, 1080);

                // Hide it back
                element.style.visibility = "hidden";
                element.style.position = "absolute";
            }

            const fileName = `${businessName.replace(/\s+/g, "_")}_Brand_Strategy.pdf`;
            pdf.save(fileName);
        } catch (error) {
            console.error("PDF Export failed:", error);
        } finally {
            setIsExporting(false);
        }
    };

    if (slides.length === 0) return null;

    return (
        <div className="w-full h-full bg-[#09090B] shadow-2xl flex flex-col relative overflow-hidden">
            {/* Hidden High-Res Rendering Layer for Export */}
            <div
                ref={exportRef}
                className="fixed top-[-10000px] left-[-10000px] pointer-events-none"
                style={{ width: '1920px', height: '1080px' }}
            >
                {slides.map((s, i) => (
                    <div
                        key={i}
                        style={{
                            width: '1920px',
                            height: '1080px',
                            visibility: 'hidden',
                            position: 'absolute',
                            top: 0,
                            left: 0
                        }}
                    >
                        <SlideRenderer slide={s} businessName={businessName} />
                    </div>
                ))}
            </div>
            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400&family=DM+Serif+Display:ital@0;1&display=swap');
                
                .font-bebas { font-family: 'Bebas Neue', sans-serif; }
                .font-dm-sans { font-family: 'DM Sans', sans-serif; }
                .font-dm-serif { font-family: 'DM Serif Display', serif; }
            `}</style>

            {/* Header / Nav */}
            <div className="flex items-center justify-between px-10 py-6 border-b border-black/5 bg-white relative z-50">
                <div className="font-bebas text-[22px] tracking-[2px] text-zinc-900">{businessName.toUpperCase()}</div>
                <div className="flex gap-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveSlide(i)}
                            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${activeSlide === i ? 'bg-[#1A1A1A] w-6' : 'bg-zinc-200'}`}
                        />
                    ))}
                </div>
            </div>

            {/* Slide Area */}
            <div className="flex-1 min-h-0 bg-[#09090B] flex items-center justify-center p-4 lg:px-12 lg:py-6 overflow-hidden">
                <div
                    className="aspect-[16/9] relative bg-white shadow-2xl overflow-hidden max-w-full max-h-full mx-auto"
                    style={{
                        containerType: 'size',
                        width: '1920px', // Large logical width to fill available space
                        height: 'auto'
                    }}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSlide}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="w-full h-full relative"
                        >
                            <SlideRenderer slide={slides[activeSlide]} businessName={businessName} />
                        </motion.div>
                    </AnimatePresence>

                    {/* HUD Controls */}
                    <div className="absolute inset-x-[4%] bottom-[4%] flex items-center justify-between z-50 pointer-events-none">
                        <button
                            onClick={(e) => { e.stopPropagation(); prevSlide(); }}
                            className="p-[1.5cqw] bg-white border border-zinc-200 text-zinc-900 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all pointer-events-auto group active:scale-95"
                        >
                            <CaretLeft size={24} className="w-[1.2cqw] h-[1.2cqw] group-hover:-translate-x-[0.2cqw] transition-transform" />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); nextSlide(); }}
                            className="p-[1.5cqw] bg-white border border-zinc-200 text-zinc-900 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all pointer-events-auto group active:scale-95"
                        >
                            <CaretRight size={24} className="w-[1.2cqw] h-[1.2cqw] group-hover:translate-x-[0.2cqw] transition-transform" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer / Context */}
            <div className="px-10 py-6 bg-white flex items-center justify-between border-t border-black/5">
                <div className="font-bebas text-[14px] text-zinc-400 tracking-[1px]">
                    {slides[activeSlide].sectionLabel.toUpperCase()}
                </div>
                <button
                    disabled={isExporting}
                    onClick={handleExport}
                    className={`flex items-center gap-2 font-bebas text-[14px] text-zinc-900 hover:text-zinc-500 transition-colors ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {isExporting ? (
                        <CircleNotch size={18} className="animate-spin" />
                    ) : (
                        <DownloadSimple size={18} />
                    )}
                    {isExporting ? 'PREPARING PDF...' : 'EXPORT STRATEGY'}
                </button>
            </div>
        </div>
    );
};

const SlideRenderer = ({ slide, businessName }: { slide: SlideData, businessName: string }) => {
    switch (slide.type) {
        case "cover":
            return (
                <div className="relative w-full h-full flex flex-col justify-end p-[8%]" style={{ background: COLORS.ink }}>
                    <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 70% 30%, rgba(255,255,255,0.03) 0%, transparent 60%)` }}></div>
                    <div className="font-bebas absolute bottom-[-4%] right-[4%] text-[30cqw] text-white/[0.02] leading-none select-none pointer-events-none">01</div>
                    <div className="relative z-10 flex items-center gap-4 mb-6 font-bebas text-[clamp(10px,1.1cqw,14px)] tracking-[3px] text-zinc-400">
                        <div className="w-8 h-px bg-zinc-700" />
                        {slide.sectionLabel.toUpperCase()}
                    </div>
                    <h1 className="relative z-10 font-bebas text-[clamp(60px,8.5cqw,140px)] leading-[0.9] text-[#F8F5F0] mb-10 uppercase">
                        {typeof slide.title === 'string' ? slide.title.split(' ')[0] : 'BRAND'}<br />
                        <span className="text-zinc-500">{typeof slide.title === 'string' ? slide.title.split(' ').slice(1).join(' ') : 'STRATEGY'}</span>
                    </h1>
                    <div className="relative z-10 w-full flex items-end justify-between border-t border-white/10 pt-8">
                        <p className="max-w-[400px] font-dm-sans text-[clamp(12px,1.2cqw,16px)] leading-relaxed text-white/40">{slide.description}</p>
                        <div className="font-bebas text-[clamp(16px,2cqw,36px)] text-white/10">01.01</div>
                    </div>
                </div>
            );

        case "intro":
            return (
                <div className="w-full h-full grid grid-cols-2">
                    <div className="bg-zinc-900 p-[8%] flex flex-col justify-between relative">
                        <div className="font-bebas text-[clamp(14px,1.5cqw,20px)] text-white/10">02</div>
                        <div className="font-bebas text-[clamp(30px,4.5cqw,80px)] leading-[0.9] text-[#F8F5F0] uppercase">{slide.title}</div>
                        <div className="flex items-center gap-3 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-500">
                            <div className="w-5 h-px bg-zinc-700" />
                            {slide.sectionLabel.toUpperCase()}
                        </div>
                    </div>
                    <div className="bg-[#F8F5F0] p-[8%] flex flex-col justify-center gap-[4cqw]">
                        <div className="flex items-center gap-2 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-400">
                            <div className="w-4 h-px bg-zinc-300" />
                            WHO WE ARE
                        </div>
                        <p className="font-dm-serif italic text-[clamp(16px,1.8cqw,26px)] leading-[1.35] text-zinc-900">"{slide.leadText}"</p>
                        <p className="font-dm-sans text-[clamp(11px,1.2cqw,15px)] leading-relaxed text-zinc-600">{slide.bodyText}</p>
                        <div className="grid grid-cols-3 gap-6 pt-[8%] border-t border-black/5">
                            {slide.stats?.map((s, i) => (
                                <div key={i}>
                                    <div className="font-bebas text-[clamp(18px,2.5cqw,36px)] text-zinc-900 leading-none mb-1">{s.value}</div>
                                    <div className="font-dm-sans text-[clamp(8px,0.6cqw,10px)] uppercase tracking-[1px] text-zinc-400 font-bold">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            );

        case "mission":
            return (
                <div className="w-full h-full bg-zinc-900 flex flex-col justify-between p-[7%] relative">
                    <div className="font-bebas absolute bottom-[-4%] right-[4%] text-[24cqw] text-white/[0.02] leading-none select-none pointer-events-none">03</div>
                    <div className="flex justify-between items-start z-10">
                        <div className="font-bebas text-[clamp(14px,1.5cqw,20px)] text-white/10">03</div>
                        <div className="flex items-center gap-3 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-white/20">
                            <div className="w-5 h-px bg-white/20" />
                            {slide.sectionLabel.toUpperCase()}
                        </div>
                    </div>
                    <div className="z-10 mt-[2cqw]">
                        <h2 className="font-bebas text-[clamp(45px,6cqw,100px)] text-white leading-[0.9] mb-8 uppercase">Brand<br />Mission</h2>
                        <div className="max-w-[800px]">
                            <p className="font-dm-sans text-[clamp(16px,1.9cqw,30px)] leading-relaxed text-white">
                                {slide.leadText}
                            </p>
                        </div>
                    </div>
                    <div className="z-10 flex justify-between items-end gap-10 mt-[2cqw]">
                        <p className="max-w-[400px] font-dm-sans text-[clamp(11px,1.2cqw,14px)] text-white/40 leading-relaxed">
                            {slide.bodyText}
                        </p>
                        <div className="font-bebas text-[clamp(40px,6cqw,90px)] text-white/5 leading-none">02</div>
                    </div>
                </div>
            );

        case "vision":
            return (
                <div className="w-full h-full grid grid-cols-[55%_45%]">
                    <div className="bg-zinc-900 p-[8%] flex flex-col justify-between relative">
                        <div className="font-bebas text-white/10 text-[clamp(14px,1.5cqw,20px)]">04</div>
                        <div>
                            <div className="flex items-center gap-3 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-500 mb-4">
                                <div className="w-5 h-px bg-zinc-700" />
                                BRAND VISION
                            </div>
                            <h2 className="font-bebas text-[clamp(40px,5.5cqw,90px)] text-[#F8F5F0] leading-[0.9] uppercase">Brand<br />Vision</h2>
                        </div>
                        <div className="font-bebas text-white/5 text-[clamp(40px,7cqw,80px)] leading-none text-right w-full">03</div>
                    </div>
                    <div className="bg-zinc-100 p-[8%] flex flex-col justify-center gap-[4cqw]">
                        <div className="flex items-center gap-2 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-400">
                            <div className="w-4 h-px bg-zinc-300" />
                            THE FUTURE WE'RE BUILDING
                        </div>
                        <p className="font-dm-serif italic text-[clamp(16px,1.8cqw,22px)] leading-[1.35] text-zinc-900">"{slide.leadText}"</p>
                        <p className="font-dm-sans text-[clamp(11px,1.2cqw,15px)] leading-relaxed text-zinc-600">{slide.bodyText}</p>
                        <div className="mt-[2cqw] flex flex-col gap-3">
                            <div className="w-10 h-1 bg-zinc-800" />
                            <div className="font-bebas text-[clamp(11px,1.6cqw,18px)] tracking-[1px] text-zinc-900 uppercase">{slide.subtitle}</div>
                        </div>
                    </div>
                </div>
            );

        case "truth":
            return (
                <div className="w-full h-full bg-[#F8F5F0] p-[7%] flex flex-col justify-between relative">
                    <div className="flex justify-between items-start z-10">
                        <div className="font-bebas text-zinc-300 text-[clamp(14px,1.5cqw,20px)]">05</div>
                        <div className="flex items-center gap-3 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-500">
                            <div className="w-5 h-px bg-zinc-300" />
                            {slide.sectionLabel.toUpperCase()}
                        </div>
                    </div>
                    <div className="z-10 mt-[2cqw]">
                        <h2 className="font-bebas text-[clamp(45px,6.5cqw,100px)] text-zinc-900 leading-[0.9] mb-8 uppercase">Unspoken<br />Truth</h2>
                        <p className="font-dm-serif italic text-[clamp(18px,2.1cqw,42px)] leading-[1.3] text-zinc-900 max-w-[850px]">"{slide.leadText}"</p>
                    </div>
                    <div className="z-10 grid grid-cols-4 gap-[2cqw] mt-[2cqw]">
                        {slide.stats?.map((s, i) => (
                            <div key={i} className="pt-[1.5cqw] border-t-2 border-zinc-200">
                                <div className="font-bebas text-[clamp(18px,2.5cqw,40px)] text-zinc-900 leading-none mb-1">{s.value}</div>
                                <div className="font-dm-sans text-[clamp(7px,0.6cqw,10px)] text-zinc-400 leading-relaxed font-bold uppercase tracking-wider">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            );

        case "values":
            return (
                <div className="w-full h-full bg-zinc-900 flex flex-col p-0">
                    <div className="px-[10%] pt-[8%] pb-[4%] flex justify-between items-end border-b border-white/5">
                        <div>
                            <div className="flex items-center gap-3 font-bebas text-[clamp(10px,1cqw,12px)] tracking-[3px] text-zinc-500 mb-4">
                                <div className="w-5 h-px bg-zinc-700" />
                                CORE BELIEFS
                            </div>
                            <h2 className="font-bebas text-[clamp(45px,6cqw,100px)] text-[#F8F5F0] leading-[0.9] uppercase">Brand<br />Values</h2>
                        </div>
                        <div className="font-bebas text-white/10 text-[clamp(20px,3cqw,36px)]">06</div>
                    </div>
                    <div className="grid grid-cols-2 grid-rows-2 flex-1 bg-white/[0.05] gap-px">
                        {slide.list?.map((v, i) => (
                            <div key={i} className={`p-[10%] flex flex-col gap-6 ${i % 2 === 0 ? 'bg-zinc-900' : 'bg-[#151515]'}`}>
                                <h3 className="font-bebas text-[clamp(20px,2.5cqw,36px)] text-zinc-100 tracking-[1px] uppercase">{v.title}</h3>
                                <p className="font-dm-sans text-[clamp(10px,1.2cqw,15px)] text-white/40 leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            );

        case "persona":
            return (
                <div className="w-full h-full bg-[#F8F5F0] p-[7%] flex flex-col justify-between relative">
                    <div className="flex justify-between items-start z-10">
                        <div>
                            <div className="flex items-center gap-3 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-500 mb-4">
                                <div className="w-5 h-px bg-zinc-300" />
                                WHO WE SERVE
                            </div>
                            <h2 className="font-bebas text-[clamp(40px,5.5cqw,90px)] text-zinc-900 leading-[0.9] uppercase">Audience<br />Persona</h2>
                        </div>
                        <div className="font-bebas text-zinc-300 text-[clamp(18px,2.5cqw,36px)]">07</div>
                    </div>
                    <div className="grid grid-cols-2 gap-[4cqw] items-center flex-1">
                        <div className="pr-[4cqw]">
                            <p className="font-dm-serif italic text-[clamp(12px,1.5cqw,20px)] text-zinc-900 leading-[1.35] mb-6 opacity-80">"{slide.leadText}"</p>
                            <p className="font-dm-sans text-[clamp(10px,1.1cqw,14px)] text-zinc-600 leading-relaxed">{slide.bodyText}</p>
                        </div>
                        <div className="bg-white p-[6%] border border-zinc-200 shadow-sm relative">
                            <h3 className="font-bebas text-[clamp(18px,2.2cqw,30px)] text-zinc-900 border-b border-zinc-100 pb-3 mb-6 uppercase">{slide.subtitle}</h3>
                            <div className="grid grid-cols-3 gap-[2cqw] mb-8">
                                {slide.stats?.map((s, i) => (
                                    <div key={i} className="pt-3 border-t-2 border-zinc-800">
                                        <div className="font-dm-sans text-[7px] uppercase tracking-[2px] text-zinc-400 font-bold mb-1">{s.label}</div>
                                        <div className="font-bebas text-[clamp(14px,2cqw,28px)] text-zinc-900">{s.value}</div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {slide.list?.map((tag, i) => (
                                    <span key={i} className="px-[1cqw] py-[0.5cqw] bg-zinc-100 text-zinc-600 font-dm-sans text-[8px] font-bold uppercase tracking-tight">{tag.title}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            );

        case "problem":
            return (
                <div className="w-full h-full bg-zinc-900 p-[7%] flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="flex items-center gap-3 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-500 mb-4">
                                <div className="w-5 h-px bg-zinc-700" />
                                PAIN POINTS
                            </div>
                            <h2 className="font-bebas text-[clamp(40px,5.5cqw,90px)] text-[#F8F5F0] leading-[0.9] uppercase">The<br />Problem</h2>
                        </div>
                        <div className="font-bebas text-white/10 text-[clamp(18px,2.5cqw,36px)]">08</div>
                    </div>
                    <div className="flex flex-col mt-[2cqw] flex-1 justify-center">
                        {slide.list?.map((p, i) => (
                            <div key={i} className="py-[1cqw] border-b border-white/5 flex gap-[2cqw] group">
                                <div className="font-bebas text-[clamp(20px,3cqw,48px)] text-white/5 group-hover:text-zinc-100 transition-colors leading-none pt-1">0{i + 1}</div>
                                <div>
                                    <h4 className="font-dm-sans font-bold text-white text-[clamp(11px,1.2cqw,17px)] mb-0.5 uppercase tracking-[1px]">{p.title}</h4>
                                    <p className="font-dm-sans text-white/40 text-[clamp(9px,1.1cqw,13px)] leading-relaxed max-w-[800px]">{p.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            );

        case "positioning":
            return (
                <div className="w-full h-full bg-[#F8F5F0] p-[7%] flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="flex items-center gap-3 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-500 mb-4">
                                <div className="w-5 h-px bg-zinc-300" />
                                WHERE WE STAND
                            </div>
                            <h2 className="font-bebas text-[clamp(40px,5.5cqw,90px)] text-zinc-900 leading-[0.9] uppercase">Brand<br />Positioning</h2>
                        </div>
                        <div className="font-bebas text-zinc-300 text-[clamp(18px,2.5cqw,36px)]">09</div>
                    </div>
                    <div className="grid grid-cols-[1.22fr_1fr] gap-[4cqw] items-center flex-1">
                        <div>
                            <p className="font-dm-serif italic text-[clamp(12px,1.5cqw,24px)] text-zinc-900 leading-snug mb-6 opacity-90">"{slide.leadText}"</p>
                            <p className="font-dm-sans text-[clamp(10px,1.1cqw,14px)] text-zinc-600 leading-relaxed mb-8">{slide.bodyText}</p>
                            <div className="bg-zinc-900 text-white p-[5%] font-dm-sans text-[clamp(10px,1.25cqw,16px)] leading-relaxed shadow-lg uppercase">
                                "{slide.subtitle}"
                            </div>
                        </div>
                        <div className="w-full overflow-hidden border border-zinc-200 bg-white shadow-sm">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="bg-zinc-50">
                                        <th className="p-[0.8cqw] text-left font-bebas text-[clamp(7px,0.6cqw,11px)] tracking-[2px] text-zinc-400 border-b border-zinc-100 uppercase">Dimension</th>
                                        {slide.extra?.columns?.map((c: string, i: number) => (
                                            <th key={i} className="p-[0.8cqw] text-left font-bebas text-[clamp(7px,0.6cqw,11px)] tracking-[2px] text-zinc-400 border-b border-zinc-100 uppercase">{c}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {slide.extra?.rows?.map((row: any, i: number) => (
                                        <tr key={i} className={row.isBrand ? 'bg-zinc-50' : ''}>
                                            <td className={`p-[0.8cqw] font-bebas text-[clamp(8px,0.9cqw,13px)] border-b border-zinc-100 ${row.isBrand ? 'text-zinc-900 border-l-4 border-l-zinc-900' : 'text-zinc-400'}`}>{row.name}</td>
                                            {row.values.map((v: string, j: number) => (
                                                <td key={j} className="p-[0.8cqw] border-b border-zinc-100">
                                                    {v === '✓' ? <CheckCircle weight="fill" className="text-zinc-800" size={13} /> : <XCircle weight="fill" className="text-zinc-200" size={13} />}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            );

        case "messaging":
            return (
                <div className="w-full h-full bg-zinc-900 p-[7%] flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <div className="flex items-center gap-3 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-500 mb-4">
                                <div className="w-5 h-px bg-zinc-700" />
                                HOW WE SELL
                            </div>
                            <h2 className="font-bebas text-[clamp(40px,5.5cqw,90px)] text-[#F8F5F0] leading-[0.9] uppercase">Brand<br />Messaging</h2>
                        </div>
                        <div className="font-bebas text-white/10 text-[clamp(18px,2.5cqw,36px)]">10</div>
                    </div>
                    <div className="grid grid-cols-2 gap-[5cqw] flex-1">
                        <div className="flex flex-col justify-center gap-[3cqw]">
                            <div>
                                <div className="font-bebas text-[clamp(7px,0.6cqw,10px)] text-zinc-400 tracking-[3px] mb-3 uppercase">Core Message</div>
                                <p className="font-dm-serif italic text-[clamp(16px,2.2cqw,36px)] text-white Leading-tight">"{slide.leadText}"</p>
                            </div>
                            <div>
                                <div className="font-bebas text-[clamp(7px,0.6cqw,10px)] text-white/20 tracking-[3px] mb-3 uppercase">Anti-Message // NEVER SAY</div>
                                <p className="font-dm-sans text-white/20 text-[clamp(9px,1.1cqw,15px)] line-through uppercase">"{slide.subtitle}"</p>
                            </div>
                        </div>
                        <div className="flex flex-col justify-center bg-white/[0.03] border border-white/5 relative">
                            {slide.list?.map((m: any, i: number) => (
                                <div key={i} className={`p-[1.4cqw] border-b border-white/5 flex flex-col gap-2 ${i === 2 ? 'bg-white/[0.03]' : ''}`}>
                                    <div className={`font-bebas text-[clamp(7px,0.65cqw,10px)] tracking-[2px] uppercase ${i === 2 ? 'text-zinc-300' : 'text-white/20'}`}>{m.title}</div>
                                    <p className="font-dm-sans text-white/70 text-[clamp(9px,1cqw,13px)] leading-relaxed italic">"{m.desc}"</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            );

        case "voice":
            return (
                <div className="w-full h-full grid grid-cols-2">
                    <div className="bg-zinc-900 p-[8%] flex flex-col justify-between">
                        <div>
                            <div className="font-bebas text-white/10 text-[clamp(14px,1.5cqw,20px)] mb-[2cqw]">11</div>
                            <div className="flex items-center gap-3 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-500 mb-[1cqw]">
                                <div className="w-5 h-px bg-zinc-700" />
                                HOW WE SOUND
                            </div>
                            <h2 className="font-bebas text-[clamp(40px,5.5cqw,90px)] text-[#F8F5F0] leading-[0.9] uppercase">Tone of<br />Voice</h2>
                        </div>
                        <div className="flex flex-wrap gap-[0.8cqw]">
                            {slide.extra?.tags?.map((t: string, i: number) => (
                                <span key={i} className={`px-[1.5cqw] py-[0.8cqw] font-bebas text-[clamp(8px,1cqw,13px)] tracking-[1px] border ${i % 2 === 0 ? 'bg-zinc-100 text-zinc-900 border-zinc-100' : 'text-[#F8F5F0] border-white/10'}`}>
                                    {t.toUpperCase()}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="bg-[#F8F5F0] p-[8%] flex flex-col justify-center gap-[3cqw]">
                        <div className="flex items-center gap-2 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-400">
                            <div className="w-4 h-px bg-zinc-300" />
                            WORDS & LANGUAGE
                        </div>
                        <div className="grid grid-cols-2 gap-[2.5cqw]">
                            <div>
                                <h4 className="font-bebas text-[clamp(11px,1.5cqw,20px)] text-zinc-800 mb-[1cqw] tracking-[1px]">WE USE</h4>
                                <div className="flex flex-wrap gap-[0.8cqw]">
                                    {slide.list?.filter((_, i) => i < 8).map((w: any, j: number) => (
                                        <span key={j} className="px-[1cqw] py-[0.5cqw] bg-zinc-100 text-zinc-700 font-dm-sans font-bold text-[clamp(7px,0.7cqw,9px)] uppercase tracking-[1px]">{w.title}</span>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className="font-bebas text-[clamp(11px,1.5cqw,20px)] text-zinc-300 mb-[1cqw] tracking-[1px]">WE AVOID</h4>
                                <div className="flex flex-wrap gap-[0.8cqw]">
                                    {slide.list?.filter((_, i) => i >= 8).map((w: any, j: number) => (
                                        <span key={j} className="px-[1cqw] py-[0.5cqw] bg-zinc-50 text-zinc-300 font-dm-sans font-bold text-[clamp(7px,0.7cqw,9px)] uppercase tracking-[1px]">{w.title}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="bg-zinc-50 border-l-4 border-zinc-900 p-[4%]">
                            <div className="font-bebas text-[clamp(7px,0.7cqw,10px)] tracking-[2px] text-zinc-400 mb-1.5 uppercase">ON-BRAND EXAMPLE</div>
                            <p className="font-dm-serif italic text-[clamp(10px,1.2cqw,16px)] text-zinc-800 opacity-90">"{slide.leadText}"</p>
                        </div>
                    </div>
                </div>
            );

        case "archetype":
            return (
                <div className="w-full h-full bg-zinc-900 p-[7%] flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="flex items-center gap-3 font-bebas text-[clamp(10px,0.9cqw,12px)] tracking-[3px] text-zinc-500 mb-4">
                                <div className="w-5 h-px bg-zinc-700" />
                                BRAND CHARACTER
                            </div>
                            <h2 className="font-bebas text-[clamp(40px,5.5cqw,90px)] text-[#F8F5F0] leading-[0.9] uppercase">Brand<br />Archetype</h2>
                        </div>
                        <div className="font-bebas text-white/10 text-[clamp(18px,2.5cqw,36px)]">12</div>
                    </div>
                    <div className="grid grid-cols-2 gap-[2cqw] flex-1 mt-[2cqw]">
                        {slide.list?.map((a, i) => (
                            <div key={i} className={`p-[4%] border ${i === 0 ? 'border-zinc-500' : 'border-white/10'} flex flex-col justify-between relative`}>
                                <div>
                                    <div className={`font-bebas text-[clamp(7px,0.65cqw,10px)] tracking-[2px] uppercase mb-3 ${i === 0 ? 'text-zinc-500' : 'text-white/20'}`}>{i === 0 ? 'Primary Archetype' : 'Secondary Archetype'}</div>
                                    <h3 className="font-bebas text-[clamp(20px,3cqw,48px)] text-white mb-[1cqw] uppercase">{a.title}</h3>
                                    <p className="font-dm-sans text-white/40 text-[clamp(9px,1cqw,13px)] leading-relaxed">{a.desc}</p>
                                </div>
                                <div className={`font-bebas text-[clamp(9px,1cqw,14px)] tracking-[1px] ${i === 0 ? 'text-zinc-500' : 'text-white/20'}`}>{a.num}</div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-[2cqw] p-[1cqw] bg-white/[0.03] border border-white/5 font-dm-sans text-white/40 text-[clamp(8px,0.9cqw,12px)] italic">
                        Combined Truth: {slide.bodyText}
                    </div>
                </div>
            );

        case "design":
            return (
                <div className="w-full h-full bg-zinc-900 p-0 flex flex-col overflow-hidden">
                    <div className="p-[5%] flex justify-between items-end border-b border-white/5 flex-none">
                        <div>
                            <div className="flex items-center gap-3 font-bebas text-[clamp(10px,0.8cqw,12px)] tracking-[3px] text-zinc-500 mb-[1cqw]">
                                <div className="w-5 h-px bg-zinc-700" />
                                VISUAL IDENTITY
                            </div>
                            <h2 className="font-bebas text-[clamp(35px,5cqw,80px)] text-[#F8F5F0] leading-[0.9] uppercase">Design<br />Direction</h2>
                        </div>
                        <div className="font-bebas text-white/10 text-[clamp(18px,2.2cqw,30px)]">13</div>
                    </div>
                    <div className="grid grid-cols-4 flex-1 min-h-0">
                        {slide.extra?.colors?.map((c: any, i: number) => (
                            <div key={i} className="flex flex-col justify-between p-[1.5cqw]" style={{ background: c.hex }}>
                                <div className="w-[2cqw] h-[2cqw] border border-black/10 shadow-sm" style={{ background: c.hex }} />
                                <div>
                                    <div className="font-bebas text-[clamp(7px,0.5cqw,9px)] tracking-[2px] uppercase mb-1 opacity-40">{c.name}</div>
                                    <div className="font-bebas text-[clamp(9px,1.2cqw,16px)] tracking-[1px] opacity-40">{c.hex}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="bg-black/20 p-[2.5cqw] grid grid-cols-2 gap-[4cqw] flex-none">
                        <div>
                            <div className="font-bebas text-[clamp(7px,0.6cqw,9px)] text-white/40 tracking-[2px] uppercase mb-2">DISPLAY FONT — {slide.extra?.displayFont || 'DENTON'}</div>
                            <div className="font-bebas text-[clamp(16px,2.5cqw,42px)] leading-none text-white uppercase tracking-[1px]">{businessName.toUpperCase()}<br />MANIFESTO</div>
                        </div>
                        <div>
                            <div className="font-bebas text-[clamp(7px,0.6cqw,9px)] text-white/40 tracking-[2px] uppercase mb-2">BODY FONT — {slide.extra?.bodyFont || 'BARLOW'}</div>
                            <p className="font-dm-sans text-[clamp(9px,1cqw,12px)] leading-relaxed text-white/60">
                                Built for clarity. Designed for scale.<br />
                                Human lead. AI supported.<br />
                                <span className="font-dm-serif italic">The signature of a category leader.</span>
                            </p>
                        </div>
                    </div>
                </div>
            );

        case "closing":
            return (
                <div className="w-full h-full bg-[#F8F5F0] flex flex-col justify-between p-[6%] relative overflow-hidden">
                    <div className="flex justify-between items-start z-10 flex-none">
                        <div className="font-bebas text-zinc-900 text-[clamp(12px,1.4cqw,18px)] tracking-[2px]">{businessName.toUpperCase()}</div>
                        <div className="font-bebas text-zinc-400 text-[clamp(9px,0.7cqw,11px)] tracking-[2px] uppercase">{slide.sectionLabel.toUpperCase()}</div>
                    </div>
                    <div className="z-10 mt-[2cqw] flex-1 flex flex-col justify-center">
                        <div className="font-bebas text-zinc-400 text-[clamp(9px,0.9cqw,12px)] tracking-[3px] uppercase mb-4">BUILDING THE FUTURE</div>
                        <h2 className="font-bebas text-[clamp(40px,6cqw,100px)] text-zinc-900 leading-[0.85] mb-8 uppercase">The<br />Foundation<br />Is Set.</h2>
                        <p className="font-dm-serif italic text-[clamp(12px,1.5cqw,18px)] text-zinc-600 leading-relaxed max-w-[500px]">"{slide.leadText}"</p>
                    </div>
                    <div className="z-10 flex justify-end items-end border-t border-zinc-200 pt-4 flex-none">
                        <div className="font-bebas text-zinc-900/5 text-[clamp(50px,8cqw,100px)] leading-none">14</div>
                    </div>
                </div>
            );

        default: return null;
    }
};

const parseDocument = (content: string, businessName: string): SlideData[] => {
    const slides: SlideData[] = [];

    // Helper to extract content by section number
    const getSection = (num: string) => {
        const regex = new RegExp(`## ${num}\\. [\\s\\S]+?\\n([\\s\\S]+?)(?=\\n##|$)`, 'i');
        const match = content.match(regex);
        return match ? match[1].trim() : "";
    };

    // Helper for key-value extraction
    const extract = (raw: string, key: string) => {
        const regex = new RegExp(`\\*\\*${key}\\*\\*: ([\\s\\S]+?)(?=\\n-|\\n##|\\n\\*\\*|$)`, 'i');
        const match = raw.match(regex);
        return match ? match[1].trim() : "";
    };

    // 01 COVER
    const coverRaw = getSection("01");
    slides.push({
        number: "01",
        sectionLabel: extract(coverRaw, "Tag Label") || `${businessName} · Brand Strategy`,
        type: "cover",
        title: extract(coverRaw, "Brand Name") || businessName,
        description: extract(coverRaw, "Description") || `Strategic foundation for ${businessName}.`
    });

    // 02 INTRO
    const introRaw = getSection("02");
    slides.push({
        number: "02",
        sectionLabel: "Introduction",
        type: "intro",
        title: extract(introRaw, "Greeting").replace(/"/g, "") || `Hello, We Are ${businessName}.`,
        leadText: extract(introRaw, "Pull Quote").replace(/"/g, "") || "We build with purpose.",
        bodyText: extract(introRaw, "Intro Paragraph") || extract(introRaw, "Founding Line") || "Solving industry gaps.",
        stats: [
            { label: extract(introRaw, "Stat 1 Label") || "EXPERIENCE", value: extract(introRaw, "Stat 1 Num") || "5 YRS" },
            { label: extract(introRaw, "Stat 2 Label") || "DELIVERY", value: extract(introRaw, "Stat 2 Num") || "1 HR" },
            { label: extract(introRaw, "Stat 3 Label") || "SUCCESS", value: extract(introRaw, "Stat 3 Num") || "100%" }
        ]
    });

    // 03 MISSION
    const missionRaw = getSection("03");
    slides.push({
        number: "03",
        sectionLabel: "Brand Mission",
        type: "mission",
        leadText: extract(missionRaw, "Mission Statement") || "Our mission statement.",
        bodyText: extract(missionRaw, "Supporting Description") || "How we deliver."
    });

    // 04 VISION
    const visionRaw = getSection("04");
    slides.push({
        number: "04",
        sectionLabel: "Brand Vision",
        type: "vision",
        leadText: extract(visionRaw, "Vision Statement") || "Our vision statement.",
        bodyText: extract(visionRaw, "Supporting Description") || "Building the future.",
        subtitle: extract(visionRaw, "Thematic Tag") || "VISIONARY CHANGE"
    });

    // 05 TRUTH
    const truthRaw = getSection("05");
    slides.push({
        number: "05",
        sectionLabel: "Unspoken Truth",
        type: "truth",
        leadText: extract(truthRaw, "Truth Quote") || "The painful market reality.",
        stats: [
            { label: extract(truthRaw, "Stat 1 Label") || "OLD WAY", value: extract(truthRaw, "Stat 1 Num") || "90%" },
            { label: extract(truthRaw, "Stat 2 Label") || "GAP", value: extract(truthRaw, "Stat 2 Num") || "EMPTY" },
            { label: extract(truthRaw, "Stat 3 Label") || "COMPETITORS", value: extract(truthRaw, "Stat 3 Num") || "SLOW" },
            { label: extract(truthRaw, "Stat 4 Label") || "OUR WAY", value: extract(truthRaw, "Stat 4 Num") || "FAST" }
        ]
    });

    // 06 VALUES
    const valuesRaw = getSection("06");
    const vList = [];
    for (let i = 1; i <= 4; i++) {
        const line = extract(valuesRaw, `Value ${i}`);
        if (line) {
            const parts = line.split(':');
            vList.push({ title: parts[0]?.trim() || `Value ${i}`, desc: parts[1]?.trim() || "Core belief." });
        }
    }
    slides.push({
        number: "06",
        sectionLabel: "Brand Values",
        type: "values",
        title: "BRAND VALUES",
        list: vList.length > 0 ? vList : [{ title: "Value", desc: "Core belief." }]
    });

    // 07 PERSONA
    const personaRaw = getSection("07");
    slides.push({
        number: "07",
        sectionLabel: "Who We Serve",
        type: "persona",
        subtitle: extract(personaRaw, "Persona Name") || "The Customer",
        leadText: extract(personaRaw, "Pull Quote").replace(/"/g, "") || "The human perspective.",
        bodyText: extract(personaRaw, "Profile") || "Audience profile detail.",
        stats: [
            { label: "AGE", value: extract(personaRaw, "Stat 1") || "25-45" },
            { label: "STAGE", value: extract(personaRaw, "Stat 2") || "GROWTH" },
            { label: "BUDGET", value: extract(personaRaw, "Stat 3") || "VARIES" }
        ],
        list: (extract(personaRaw, "Tags")).split(',').map(tag => ({ title: tag.trim(), desc: "" }))
    });

    // 08 PROBLEM
    const problemRaw = getSection("08");
    const pList = [];
    for (let i = 1; i <= 5; i++) {
        const line = extract(problemRaw, `Problem 0${i}`) || extract(problemRaw, `Problem ${i}`);
        if (line) {
            const parts = line.split(':');
            pList.push({ title: parts[0]?.trim() || `Problem ${i}`, desc: parts[1]?.trim() || "Specific pain point." });
        }
    }
    slides.push({
        number: "08",
        sectionLabel: "Pain Points",
        type: "problem",
        list: pList.length > 0 ? pList : [{ title: "Problem", desc: "Pain point." }]
    });

    // 09 POSITIONING
    const positioningRaw = getSection("09");
    const tableStr = positioningRaw.split('Comparison Table:')[1] || "";
    // Simple table parser
    const rows = tableStr.trim().split('\n').filter(r => r.includes('|') && !r.includes('---') && !r.includes('Competitive Dimension'));

    slides.push({
        number: "09",
        sectionLabel: "Brand Positioning",
        type: "positioning",
        subtitle: extract(positioningRaw, "Positioning Quote").replace(/"/g, "") || "The competitive claim.",
        leadText: extract(positioningRaw, "Highlight Box").replace(/"/g, "") || "The sharpest edge.",
        bodyText: extract(positioningRaw, "Supporting Description") || "The strategic lane.",
        extra: {
            columns: ["STRATEGY", "SPEED", "PRICE"], // Dimension names from table would be better but keeping simple
            rows: rows.map(r => {
                const cells = r.split('|').map(c => c.trim()).filter(Boolean);
                return {
                    name: cells[0] || "Competitor",
                    values: cells.slice(1).map(v => v.includes('✓') ? '✓' : '✗'),
                    isBrand: (cells[0]?.toLowerCase() === businessName.toLowerCase() || cells[0] === "[Business Name]")
                };
            })
        }
    });

    // 10 MESSAGING
    const messagingRaw = getSection("10");
    slides.push({
        number: "10",
        sectionLabel: "Brand Messaging",
        type: "messaging",
        leadText: extract(messagingRaw, "Core Message") || "The primary claim.",
        subtitle: extract(messagingRaw, "Anti-Message") || "What we never say.",
        list: [
            { title: "COLD MESSAGE", desc: extract(messagingRaw, "Cold Message") || "Outreach messaging." },
            { title: "WARM MESSAGE", desc: extract(messagingRaw, "Warm Message") || "Mid-funnel messaging." },
            { title: "HOT MESSAGE", desc: extract(messagingRaw, "Hot Message") || "Conversion messaging." }
        ]
    });

    // 11 VOICE
    const voiceRaw = getSection("11");
    slides.push({
        number: "11",
        sectionLabel: "Tone of Voice",
        type: "voice",
        leadText: extract(voiceRaw, "On-Brand Example") || "Talk like this.",
        extra: {
            tags: (extract(voiceRaw, "Personality Tags")).split(',').map(t => t.trim())
        },
        list: [
            ...(extract(voiceRaw, "Words to Use")).split(',').map(w => ({ title: w.trim(), desc: "USE" })),
            ...(extract(voiceRaw, "Words to Avoid")).split(',').map(w => ({ title: w.trim(), desc: "AVOID" }))
        ]
    });

    // 12 ARCHETYPE
    const archetypeRaw = getSection("12");
    const pArch = extract(archetypeRaw, "Primary Archetype");
    const sArch = extract(archetypeRaw, "Secondary Archetype");

    slides.push({
        number: "12",
        sectionLabel: "Brand Archetype",
        type: "archetype",
        bodyText: extract(archetypeRaw, "Combined Truth") || "Balanced brand character.",
        list: [
            {
                title: pArch.split(':')[0]?.trim() || "THE SAGE",
                desc: pArch.split(':')[1]?.trim() || "Character description.",
                num: extract(archetypeRaw, "Primary Traits").toUpperCase() || "WISDOM · TRUTH"
            },
            {
                title: sArch.split(':')[0]?.trim() || "THE CREATOR",
                desc: sArch.split(':')[1]?.trim() || "Character description.",
                num: extract(archetypeRaw, "Secondary Traits").toUpperCase() || "VISION · CRAFT"
            }
        ]
    });

    // 13 DESIGN
    const designRaw = getSection("13");
    slides.push({
        number: "13",
        sectionLabel: "Design Direction",
        type: "design",
        bodyText: extract(designRaw, "Direction Note"),
        extra: {
            colors: [
                { name: extract(designRaw, "Color 1").split('-')[0]?.trim() || "CHARCOAL", hex: extract(designRaw, "Color 1").split('-')[1]?.trim() || "#1A1A1A" },
                { name: extract(designRaw, "Color 2").split('-')[0]?.trim() || "ZINC", hex: extract(designRaw, "Color 2").split('-')[1]?.trim() || "#71717A" },
                { name: extract(designRaw, "Color 3").split('-')[0]?.trim() || "CREAM", hex: extract(designRaw, "Color 3").split('-')[1]?.trim() || "#F8F5F0" },
                { name: extract(designRaw, "Color 4").split('-')[0]?.trim() || "SAND", hex: extract(designRaw, "Color 4").split('-')[1]?.trim() || "#E5E1D8" }
            ],
            displayFont: extract(designRaw, "Display Font") || "Bebas Neue",
            bodyFont: extract(designRaw, "Body Font") || "DM Sans"
        }
    });

    // 14 CLOSING
    const closingRaw = getSection("14");
    slides.push({
        number: "14",
        sectionLabel: "Manifesto",
        type: "closing",
        leadText: extract(closingRaw, "Closing Manifesto") || "Strategy comes first.",
        subtitle: extract(closingRaw, "Next Step") || "Ready to build."
    });

    return slides;
};
