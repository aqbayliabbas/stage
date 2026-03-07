"use client"

import { useState, useEffect, useRef } from "react"
import { createClient } from "@/lib/supabase/client"
import { motion, AnimatePresence } from "framer-motion"
import {
    ChatCircleDots,
    PaperPlaneRight as Send,
    Sparkle,
    Robot,
    Lightning,
    ArrowsCounterClockwise,
    Info,
    Clock,
    Plus,
    CaretRight,
    Spinner,
    Trash,
    User
} from "@phosphor-icons/react"
import { cn } from "@/components/ui/utils"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { ASSISTANT_SYSTEM_PROMPT_TEMPLATE } from "@/lib/assistant-prompt"

interface Message {
    role: "user" | "assistant"
    content: string
}

interface ChatSession {
    id: string
    title: string
    created_at: string
}

export default function AssistantPage() {
    const [input, setInput] = useState("")
    const [messages, setMessages] = useState<Message[]>([])
    const [chats, setChats] = useState<ChatSession[]>([])
    const [selectedChatId, setSelectedChatId] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [isInitialLoading, setIsInitialLoading] = useState(true)
    const [strategy, setStrategy] = useState<any>(null)
    const [user, setUser] = useState<any>(null)
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const textareaRef = useRef<HTMLTextAreaElement>(null)
    const supabase = createClient()

    useEffect(() => {
        const init = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return
            setUser(user)

            const { data: strat } = await supabase
                .from("brand_strategies")
                .select("*")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false })
                .limit(1)
                .single()
            setStrategy(strat)

            await fetchChats(user.id)
            setIsInitialLoading(false)
        }
        init()
    }, [supabase])

    // Keep focus on input unless loading or not started
    useEffect(() => {
        if (!isLoading && !isInitialLoading) {
            textareaRef.current?.focus()
        }
    }, [isLoading, isInitialLoading, messages])

    const fetchChats = async (userId: string) => {
        const { data } = await supabase
            .from("chats")
            .select("*")
            .eq("user_id", userId)
            .order("updated_at", { ascending: false })
        if (data) setChats(data)
    }

    const fetchMessages = async (chatId: string) => {
        const { data } = await supabase
            .from("chat_messages")
            .select("*")
            .eq("chat_id", chatId)
            .order("created_at", { ascending: true })
        if (data) setMessages(data.map(m => ({ role: m.role, content: m.content })))
    }

    useEffect(() => {
        if (selectedChatId) {
            fetchMessages(selectedChatId)
        } else {
            setMessages([])
        }
    }, [selectedChatId])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

    const handleSendMessage = async (e?: React.FormEvent) => {
        e?.preventDefault()
        if (!input.trim() || isLoading || !user) return

        let currentChatId = selectedChatId
        const userContent = input.trim()
        setInput("")

        if (!currentChatId) {
            const { data: newChat, error: chatError } = await supabase
                .from("chats")
                .insert({
                    user_id: user.id,
                    title: userContent.substring(0, 30) + (userContent.length > 30 ? "..." : "")
                })
                .select()
                .single()

            if (chatError || !newChat) return
            currentChatId = newChat.id
            setSelectedChatId(currentChatId)
            setChats([newChat, ...chats])
        }

        const userMsg: Message = { role: "user", content: userContent }
        setMessages(prev => [...prev, userMsg])
        setIsLoading(true)

        await supabase.from("chat_messages").insert({
            chat_id: currentChatId,
            role: "user",
            content: userContent
        })

        const systemPrompt = ASSISTANT_SYSTEM_PROMPT_TEMPLATE.replace(
            "[BRAND_STRATEGY_DOCUMENT]",
            strategy ? strategy.strategy_content : "No strategy document found yet."
        )

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: [...messages, userMsg],
                    systemPrompt
                }),
            })

            const data = await response.json()
            if (data.message) {
                const aiMsg: Message = { role: "assistant", content: data.message }
                setMessages(prev => [...prev, aiMsg])

                await supabase.from("chat_messages").insert({
                    chat_id: currentChatId,
                    role: "assistant",
                    content: data.message
                })

                await supabase.from("chats").update({ updated_at: new Date().toISOString() }).eq("id", currentChatId)
            }
        } catch (error) {
            console.error("Chat error:", error)
        } finally {
            setIsLoading(false)
        }
    }

    const deleteChat = async (id: string) => {
        await supabase.from("chats").delete().eq("id", id)
        setChats(chats.filter(c => c.id !== id))
        if (selectedChatId === id) setSelectedChatId(null)
    }

    return (
        <div className="flex h-full bg-white relative overflow-hidden">
            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col h-full bg-white relative border-r border-zinc-100">
                {/* 3.1 Simplified Header */}
                <header className="px-10 py-6 border-b border-zinc-100 flex items-center justify-between sticky top-0 z-30 bg-white/80 backdrop-blur-xl">
                    <div>
                        <h2 className="text-[17px] font-bold text-zinc-900 tracking-tight mb-1">
                            {selectedChatId ? chats.find(c => c.id === selectedChatId)?.title : "Assistant"}
                        </h2>
                        <span className="text-[12px] font-medium text-zinc-400">
                            {strategy ? strategy.business_name : "General Mode"}
                        </span>
                    </div>

                    <button
                        onClick={() => setSelectedChatId(null)}
                        className="h-10 px-4 bg-zinc-900 text-white rounded-xl text-[12px] font-bold hover:bg-zinc-800 transition-all flex items-center gap-2 shadow-sm"
                    >
                        <Plus size={16} weight="bold" />
                        New Discussion
                    </button>
                </header>

                {/* 3.2 Conversation Area */}
                <div className="flex-1 overflow-y-auto px-10 py-16 scroll-smooth">
                    <div className="max-w-[800px] mx-auto space-y-12">
                        {messages.length === 0 ? (
                            <div className="space-y-16 py-12">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-center"
                                >
                                    <h3 className="text-[48px] font-serif font-bold text-zinc-900 mb-6 leading-[1.1]">
                                        Your Brand Stylist.
                                    </h3>
                                    <p className="text-[20px] text-zinc-500 max-w-[540px] mx-auto font-medium leading-relaxed">
                                        Ask anything about your brand. Every answer is grounded in your unique strategy.
                                    </p>
                                </motion.div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {[
                                        { title: "Review my copy", body: "Paste your copy and I'll ensure it perfectly matches your brand voice." },
                                        { title: "Campaign Strategy", body: "I'll generate a full campaign brief built on your positioning." },
                                        { title: "Strategic Advice", body: "Stuck on a decision? Let's check it against your core values." },
                                        { title: "Who am I speaking to?", body: "Remind me who my ideal customer is and what matters to them." }
                                    ].map((item, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.1 * i }}
                                            onClick={() => setInput(item.title === "Review my copy" ? "Review this for brand consistency: [paste here]" : item.title)}
                                            className="bg-zinc-50/50 text-left p-8 rounded-[24px] border border-zinc-100 hover:border-zinc-300 transition-all group cursor-pointer"
                                        >
                                            <h4 className="text-[17px] font-bold text-zinc-900 mb-2 tracking-tight group-hover:text-zinc-600 transition-colors">{item.title}</h4>
                                            <p className="text-[14px] text-zinc-500 leading-relaxed font-medium">{item.body}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-16">
                                {messages.map((msg, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={cn(
                                            "flex flex-col",
                                            msg.role === "user" ? "items-end" : "items-start"
                                        )}
                                    >
                                        {msg.role === "assistant" && (
                                            <div className="flex items-center gap-2 mb-4">
                                                <div className="w-6 h-6 rounded bg-zinc-900 flex items-center justify-center text-white">
                                                    <Sparkle size={12} weight="fill" />
                                                </div>
                                                <span className="text-[12px] font-bold text-zinc-900 uppercase tracking-wider">{strategy?.business_name || "Assistant"}</span>
                                            </div>
                                        )}
                                        <div className={cn(
                                            "text-[16px] font-normal leading-relaxed overflow-hidden",
                                            msg.role === "user"
                                                ? "bg-zinc-100 text-zinc-900 p-6 rounded-2xl rounded-tr-none max-w-[85%] border border-zinc-200"
                                                : "text-zinc-900 max-w-full w-full border-l-4 border-zinc-100 pl-8"
                                        )}>
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    p: ({ node, ...props }) => <p className="mb-6 last:mb-0" {...props} />,
                                                    ul: ({ node, ...props }) => <ul className="list-disc ml-6 mb-6 space-y-3" {...props} />,
                                                    ol: ({ node, ...props }) => <ol className="list-decimal ml-6 mb-6 space-y-3" {...props} />,
                                                    li: ({ node, ...props }) => <li className="pl-2" {...props} />,
                                                    strong: ({ node, ...props }) => <strong className="font-bold text-zinc-900" {...props} />,
                                                    h2: ({ node, ...props }) => <h2 className="text-[22px] font-bold mb-6 mt-10 text-zinc-900 tracking-tight" {...props} />,
                                                    h3: ({ node, ...props }) => <h3 className="text-[18px] font-bold mb-4 mt-8 text-zinc-900 tracking-tight" {...props} />,
                                                }}
                                            >
                                                {msg.content}
                                            </ReactMarkdown>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                        {isLoading && (
                            <div className="flex items-center gap-4 text-zinc-400 px-4 py-8">
                                <Spinner size={18} className="animate-spin" />
                                <span className="text-[14px] font-medium tracking-tight">Drafting strategic response...</span>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* 3.3 Message Input with Quick Actions */}
                <div className="border-t border-zinc-100 bg-white sticky bottom-0 z-20">
                    <div className="max-w-[800px] mx-auto px-10 pt-6 pb-10 space-y-6">
                        {/* Quick Actions Row */}
                        {!isLoading && (
                            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
                                {[
                                    { label: "Review my copy", prefill: "Review this for brand consistency: [paste here]" },
                                    { label: "Campaign idea", prefill: "Generate a campaign strategy brief for this month" },
                                    { label: "Check consistency", prefill: "Here's some copy I wrote. Is it on-brand? [paste here]" },
                                    { label: "Positioning advice", prefill: "Help me explain my positioning for [context]" },
                                    { label: "Write in my voice", prefill: "Write [type of content] in my brand voice" }
                                ].map((chip, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setInput(chip.prefill)}
                                        className="whitespace-nowrap px-4 py-2 rounded-full border border-zinc-100 bg-zinc-50 text-[12px] font-bold text-zinc-500 hover:border-zinc-300 hover:bg-white hover:text-zinc-900 transition-all shadow-sm"
                                    >
                                        {chip.label}
                                    </button>
                                ))}
                            </div>
                        )}

                        <form onSubmit={handleSendMessage} className="relative">
                            <textarea
                                ref={textareaRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault()
                                        handleSendMessage()
                                    }
                                }}
                                placeholder="Ask about your positioning, audience, or copy..."
                                className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl px-6 py-5 pr-16 text-[16px] font-medium text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-400 focus:bg-white transition-all resize-none min-h-[64px] shadow-sm"
                                rows={1}
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                className="absolute right-3 top-3 w-11 h-11 bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-100 rounded-xl flex items-center justify-center text-white transition-all group/send"
                            >
                                <Send size={20} weight="bold" />
                            </button>
                        </form>

                        <div className="flex items-center justify-between px-2">
                            <div className="flex items-center gap-4">
                                <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">Usage: 12 / 50</span>
                                <div className="w-32 h-1 bg-zinc-100 rounded-full overflow-hidden">
                                    <div className="w-[24%] h-full bg-zinc-300 rounded-full" />
                                </div>
                            </div>
                            <p className="text-[10px] text-zinc-300 font-bold uppercase tracking-widest">
                                Resets Mar 1st
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side History & Context */}
            <aside className="w-80 bg-zinc-50/30 flex flex-col h-full border-l border-zinc-100/50">
                {/* Brand Focus / Context Section */}
                <div className="p-8 border-b border-zinc-100">
                    <div className="flex items-center gap-2 mb-6">
                        <Info size={14} className="text-zinc-400" />
                        <h3 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">Active Context</h3>
                    </div>

                    {strategy ? (
                        <div className="space-y-6">
                            <div>
                                <h4 className="text-[14px] font-bold text-zinc-900 mb-1">{strategy.business_name}</h4>
                                <p className="text-[12px] text-zinc-500 leading-relaxed">
                                    Strategy grounded.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-2 py-1 bg-zinc-100 rounded text-[10px] font-bold text-zinc-500 uppercase tracking-tight">Active</span>
                            </div>
                        </div>
                    ) : (
                        <p className="text-[12px] text-zinc-400 font-medium italic">
                            No strategy detected. AI is operating in discovery mode.
                        </p>
                    )}
                </div>

                {/* History Section */}
                <div className="flex-1 flex flex-col min-h-0">
                    <div className="px-8 py-6 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Clock size={14} className="text-zinc-400" />
                            <h3 className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">History</h3>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 pb-8 space-y-1">
                        <AnimatePresence>
                            {chats.map((chat) => (
                                <motion.div
                                    key={chat.id}
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className={cn(
                                        "group px-4 py-3 rounded-xl cursor-pointer transition-all border",
                                        selectedChatId === chat.id
                                            ? "bg-white border-zinc-200 shadow-sm text-zinc-900"
                                            : "bg-transparent border-transparent text-zinc-500 hover:bg-white hover:border-zinc-100 hover:text-zinc-900"
                                    )}
                                    onClick={() => setSelectedChatId(chat.id)}
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <h4 className="text-[13px] font-bold truncate flex-1 leading-none">{chat.title}</h4>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                deleteChat(chat.id)
                                            }}
                                            className="opacity-0 group-hover:opacity-100 p-1 text-zinc-400 hover:text-red-500 transition-all rounded-md hover:bg-red-50"
                                        >
                                            <Trash size={12} weight="bold" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {chats.length === 0 && !isInitialLoading && (
                            <div className="text-center py-12 px-8">
                                <p className="text-[12px] font-medium text-zinc-300">
                                    Your strategic history will appear here.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </aside>
        </div>
    )
}
