"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "./utils";

export const SectionLabel = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className={cn(
            "inline-block bg-near-black text-white px-5 py-2 rounded-xl text-[11px] font-bold tracking-[0.25em] uppercase mb-8",
            className
        )}
    >
        {children}
    </motion.div>
);
