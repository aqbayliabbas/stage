"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "./utils";

export const SectionHeadline = ({ children, className, serif = true }: { children: React.ReactNode; className?: string; serif?: boolean }) => (
    <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
            "text-[48px] md:text-[56px] lg:text-[64px] leading-[1.05] text-near-black font-bold mb-8 tracking-tight",
            serif && "font-serif",
            className
        )}
    >
        {children}
    </motion.h2>
);
