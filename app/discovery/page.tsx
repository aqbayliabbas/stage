"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PaperPlaneTilt, Sparkle, ArrowDown, Spinner, DownloadSimple, CheckCircle, SignOut } from "@phosphor-icons/react";
import { cn } from "@/components/ui/utils";
import { BrandStrategySlides } from "@/components/BrandStrategySlides";
import { isSupabaseConfigured, supabase as supabaseClient } from "@/lib/supabase";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

interface Message {
    role: "user" | "assistant";
    content: string;
}

// Simple markdown-to-html converter for the AI responses
function renderMarkdown(text: string): string {
    let html = text
        // Headers
        .replace(/^### (.+)$/gm, '<h3 class="text-[18px] font-serif font-bold text-near-black mt-8 mb-3 tracking-tight">$1</h3>')
        .replace(/^## (.+)$/gm, '<h2 class="text-[22px] font-serif font-bold text-near-black mt-10 mb-4 tracking-tight border-b border-zinc-100 pb-3">$1</h2>')
        .replace(/^# (.+)$/gm, '<h1 class="text-[28px] font-serif font-bold text-near-black mt-6 mb-6 tracking-tight">$1</h1>')
        // Bold
        .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-near-black">$1</strong>')
        // Italic
        .replace(/\*(.+?)\*/g, '<em class="italic">$1</em>')
        // Bullet lists
        .replace(/^- (.+)$/gm, '<li class="flex items-start gap-3 text-[15px] leading-relaxed"><span class="w-1.5 h-1.5 rounded-full bg-primary-yellow mt-2 shrink-0"></span><span>$1</span></li>')
        // Numbered lists
        .replace(/^\d+\. (.+)$/gm, '<li class="flex items-start gap-3 text-[15px] leading-relaxed ml-2"><span>$1</span></li>')
        // Paragraphs (double line breaks)
        .replace(/\n\n/g, '</p><p class="mb-4 leading-relaxed">')
        // Single line breaks within paragraphs
        .replace(/\n/g, '<br />');

    // Wrap list items
    html = html.replace(/((?:<li[^>]*>.*?<\/li>\s*)+)/g, '<ul class="space-y-2 my-4">$1</ul>');

    return `<p class="mb-4 leading-relaxed">${html}</p>`;
}

export default function DiscoveryPage() {
    const supabase = createClient();
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [showScrollDown, setShowScrollDown] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const messagesContainerRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        const getUser = async () => {
            const { data: { user: authUser } } = await supabase.auth.getUser();
            setUser(authUser);
        };
        getUser();
    }, [supabase]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push("/login");
    };

    const scrollToBottom = useCallback(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages, scrollToBottom]);

    // Handle scroll to show/hide scroll down button
    useEffect(() => {
        const container = messagesContainerRef.current;
        if (!container) return;
        const handleScroll = () => {
            const { scrollTop, scrollHeight, clientHeight } = container;
            setShowScrollDown(scrollHeight - scrollTop - clientHeight > 100);
        };
        container.addEventListener("scroll", handleScroll);
        return () => container.removeEventListener("scroll", handleScroll);
    }, []);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
        }
    }, [input]);

    // Keep focus on input after AI finished thinking or when starting
    useEffect(() => {
        if (!isLoading && hasStarted && textareaRef.current) {
            textareaRef.current.focus();
        }
    }, [isLoading, hasStarted]);

    const TRIGGER_MESSAGE: Message = { role: "user", content: "I just signed up. Start the brand discovery session." };

    const startDiscovery = async () => {
        setHasStarted(true);
        setIsLoading(true);

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: [TRIGGER_MESSAGE],
                }),
            });

            const data = await response.json();
            if (data.message) {
                setMessages([TRIGGER_MESSAGE, { role: "assistant", content: data.message }]);
            }
        } catch {
            setMessages([TRIGGER_MESSAGE, {
                role: "assistant",
                content: "Welcome to Stage. Before we build your brand, we need to understand it — and that starts with understanding you and your business.\n\nI'm going to ask you 13 questions. Take your time with each one. There are no wrong answers — only honest ones and vague ones. I'll let you know if I need more.\n\nReady? Let's start.\n\n**Question 1 of 13**\n\nWhat's the name of your business? Or if you're still deciding, what are you working with for now?"
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const sendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { role: "user", content: input.trim() };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput("");
        setIsLoading(true);

        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
        }

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: newMessages }),
            });

            const data = await response.json();
            if (data.message) {
                setMessages([...newMessages, { role: "assistant", content: data.message }]);
            }
        } catch {
            setMessages([
                ...newMessages,
                { role: "assistant", content: "Something went wrong. Please try again." },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const lastMessage = messages[messages.length - 1];
    const isAssistant = lastMessage?.role === "assistant";
    const hasDocument = isAssistant &&
        (lastMessage.content.includes("Strategic Foundation") ||
            lastMessage.content.includes("01. Cover") ||
            lastMessage.content.includes("02. Introduction"));

    const [businessName, setBusinessName] = useState("Your Brand");
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        if (!user || !hasDocument || isSaving) return;

        if (!isSupabaseConfigured) {
            alert("Supabase is not configured yet. Please add your SUPABASE_URL and SUPABASE_ANON_KEY to .env.local.");
            window.location.href = '/';
            return;
        }

        setIsSaving(true);
        try {
            // profiles sync
            await supabaseClient!.from('profiles').upsert({
                id: user.id,
                email: user.email,
                updated_at: new Date().toISOString()
            });

            const { error } = await supabaseClient!.from('brand_strategies').insert([
                {
                    user_id: user.id,
                    business_name: businessName,
                    strategy_content: lastMessage.content,
                    resume: lastMessage.content.substring(0, 300) + "..."
                }
            ]);

            if (error) throw error;
            router.push('/');
        } catch (error) {
            console.error("Save failed:", error);
            alert("Failed to save strategy. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    useEffect(() => {
        if (messages.length >= 3) {
            const nameMsg = messages[2];
            if (nameMsg && nameMsg.role === "user") {
                setBusinessName(nameMsg.content.trim());
            }
        }
    }, [messages]);

    return (
        <div className="h-screen flex flex-col bg-white relative overflow-hidden">
            <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-white/80 backdrop-blur-xl border-b border-zinc-100/50">
                <div className="flex items-center gap-2">
                    <Sparkle size={20} weight="fill" className="text-primary-yellow" />
                    <span className="text-[24px] font-serif font-bold tracking-tighter text-near-black">Stage</span>
                </div>
                <div className="flex items-center gap-6">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-zinc-400 hover:text-near-black transition-colors"
                    >
                        <SignOut size={18} />
                        Logout
                    </button>
                    {user && (
                        <div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-[11px] font-bold text-zinc-500 border border-zinc-200">
                            {user.email?.[0].toUpperCase()}
                        </div>
                    )}
                </div>
            </header>

            {!hasStarted && (
                <div className="flex-1 flex items-center justify-center px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="text-center max-w-[600px]"
                    >
                        <motion.div
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="inline-flex items-center justify-center w-20 h-20 bg-primary-yellow/10 rounded-2xl mb-10 border border-primary-yellow/20"
                        >
                            <Sparkle size={36} weight="fill" className="text-primary-yellow" />
                        </motion.div>

                        <h1 className="text-[48px] md:text-[64px] font-serif font-bold tracking-tight text-near-black leading-[0.95] mb-6">
                            Let's build your<br />
                            brand <span className="hand-underline decoration-primary-yellow italic">strategy.</span>
                        </h1>

                        <p className="text-[18px] text-zinc-500 leading-relaxed mb-12 max-w-[480px] mx-auto font-sans">
                            A senior strategist is ready to guide you through a focused discovery session. In about 20 minutes, you'll have a complete brand foundation.
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={startDiscovery}
                            className="bg-primary-yellow text-near-black px-14 py-5 rounded-xl text-[14px] font-bold uppercase tracking-[0.2em] shadow-[0_10px_30px_rgba(245,183,49,0.3)] hover:shadow-[0_15px_40px_rgba(245,183,49,0.4)] transition-all border-none flex items-center gap-3 mx-auto"
                        >
                            Begin Discovery
                            <Sparkle size={18} weight="fill" />
                        </motion.button>

                        <p className="mt-8 text-[12px] text-zinc-400 font-medium">
                            13 questions · ~20 minutes · Complete brand strategy document
                        </p>
                    </motion.div>
                </div>
            )}

            {hasStarted && (
                <>
                    <div
                        ref={messagesContainerRef}
                        className="flex-1 overflow-y-auto pt-24 pb-40 px-4 md:px-6"
                    >
                        <div className="max-w-[780px] mx-auto space-y-1">
                            <AnimatePresence mode="popLayout">
                                {messages.filter((_, i) => i > 0).map((msg, idx) => (
                                    <React.Fragment key={idx}>
                                        <motion.div
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.4, ease: "easeOut" }}
                                            className={cn(
                                                "flex w-full",
                                                msg.role === "user" ? "justify-end" : "justify-start"
                                            )}
                                        >
                                            <div
                                                className={cn(
                                                    "max-w-[90%] md:max-w-[85%]",
                                                    msg.role === "user"
                                                        ? "bg-near-black text-white rounded-2xl rounded-br-md px-6 py-4 my-3 shadow-lg"
                                                        : "py-6 px-2 text-near-black"
                                                )}
                                            >
                                                {msg.role === "assistant" ? (
                                                    <div
                                                        className="prose prose-zinc max-w-none text-[16px] leading-[1.8] font-sans [&_h1]:font-serif [&_h2]:font-serif [&_h3]:font-serif [&_strong]:text-near-black"
                                                        dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
                                                    />
                                                ) : (
                                                    <p className="text-[16px] leading-[1.7] font-sans">{msg.content}</p>
                                                )}
                                            </div>
                                        </motion.div>

                                        {msg.role === "assistant" &&
                                            idx === messages.filter((_, i) => i > 0).length - 1 &&
                                            hasDocument && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 30 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.5, duration: 0.8 }}
                                                    className="w-full py-12"
                                                >
                                                    <BrandStrategySlides
                                                        businessName={businessName}
                                                        documentContent={msg.content}
                                                    />

                                                    <div className="flex flex-col items-center gap-6 mt-16 pb-20">
                                                        <div className="flex items-center gap-3 px-6 py-3 bg-green-50 text-green-700 font-bold text-[13px] uppercase tracking-wider">
                                                            <CheckCircle size={20} weight="fill" />
                                                            Strategic Foundation Complete
                                                        </div>
                                                        <button
                                                            onClick={handleSave}
                                                            disabled={isSaving}
                                                            className="px-8 py-4 bg-zinc-900 text-white font-bold text-[15px] rounded-xl hover:bg-zinc-800 transition-all shadow-xl flex items-center gap-2"
                                                        >
                                                            {isSaving ? (
                                                                <>
                                                                    <Spinner size={18} className="animate-spin" />
                                                                    Saving Strategy
                                                                </>
                                                            ) : (
                                                                'Save & Finish Session'
                                                            )}
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            )}
                                    </React.Fragment>
                                ))}
                            </AnimatePresence>

                            {isLoading && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex justify-start"
                                >
                                    <div className="py-6 px-2 flex items-center gap-3">
                                        <div className="flex items-center gap-1.5">
                                            {[0, 1, 2].map(i => (
                                                <motion.div
                                                    key={i}
                                                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                                                    transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                                                    className="w-1.5 h-1.5 rounded-full bg-zinc-900"
                                                />
                                            ))}
                                        </div>
                                        <span className="text-[13px] text-zinc-400 font-semibold tracking-tight">
                                            Processing
                                        </span>
                                    </div>
                                </motion.div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>
                    </div>

                    <AnimatePresence>
                        {showScrollDown && (
                            <motion.button
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                onClick={scrollToBottom}
                                className="absolute bottom-44 left-1/2 -translate-x-1/2 z-40 w-10 h-10 rounded-full bg-white border border-zinc-200 shadow-lg flex items-center justify-center hover:bg-zinc-50 transition-all"
                            >
                                <ArrowDown size={16} className="text-zinc-500" />
                            </motion.button>
                        )}
                    </AnimatePresence>

                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white to-white/0 pt-12 pb-6 px-4 md:px-6">
                        <div className="max-w-[780px] mx-auto">
                            <div className="relative bg-white border border-zinc-200 rounded-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.04)] overflow-hidden focus-within:border-primary-yellow/50 focus-within:shadow-[0_0_0_3px_rgba(245,183,49,0.1)] transition-all">
                                <textarea
                                    ref={textareaRef}
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Type your answer..."
                                    disabled={isLoading}
                                    rows={1}
                                    className="w-full resize-none bg-transparent px-6 py-5 pr-16 text-[16px] text-near-black placeholder:text-zinc-300 focus:outline-none font-sans leading-relaxed disabled:opacity-50"
                                />
                                <button
                                    onClick={sendMessage}
                                    disabled={!input.trim() || isLoading}
                                    className={cn(
                                        "absolute right-3 bottom-3 w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                                        input.trim() && !isLoading
                                            ? "bg-primary-yellow text-near-black shadow-md hover:shadow-lg hover:scale-105"
                                            : "bg-zinc-100 text-zinc-300 cursor-not-allowed"
                                    )}
                                >
                                    {isLoading ? (
                                        <Spinner size={18} className="animate-spin" />
                                    ) : (
                                        <PaperPlaneTilt size={18} weight="fill" />
                                    )}
                                </button>
                            </div>
                            <p className="text-center mt-3 text-[11px] text-zinc-400 font-medium">
                                Stage · AI-powered brand strategy · Press Enter to send
                            </p>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
