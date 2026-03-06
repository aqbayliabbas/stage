"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "./utils";

export const Button = ({
    children,
    className,
    variant = "primary",
    ...props
}: HTMLMotionProps<"button"> & { variant?: "primary" | "secondary" | "outline" }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "rounded-2xl px-10 py-5 text-[15px] font-bold transition-all duration-300 flex items-center justify-center gap-2 tracking-tight uppercase tracking-widest",
                variant === "primary" ? "bg-primary-yellow text-near-black shadow-[0_10px_30px_rgba(245,183,49,0.3)] hover:shadow-[0_15px_40px_rgba(245,183,49,0.4)]" :
                    variant === "secondary" ? "bg-near-black text-white hover:bg-black" :
                        "border-2 border-near-black bg-transparent text-near-black hover:bg-near-black hover:text-white",
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
};
