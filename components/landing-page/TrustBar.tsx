"use client";

import React from "react";
import { motion } from "framer-motion";

export const TrustBar = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1 }}
            className="bg-white py-12 overflow-hidden whitespace-nowrap border-y border-zinc-100 dots-light"
        >
            <motion.div
                animate={{ x: [0, -1000] }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                className="flex items-center gap-16"
            >
                {[1, 2, 3, 4, 1, 2, 3, 4].map((i, idx) => (
                    <React.Fragment key={idx}>
                        <span className="text-[13px] font-bold text-near-black uppercase tracking-[0.2em] flex items-center gap-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-yellow" />
                            {i === 1 && "Found my positioning in 30 minutes   Sarah K."}
                            {i === 2 && "Sounds like no one else in my market   James R."}
                            {i === 3 && "Worth more than my last agency invoice   Alex M."}
                            {i === 4 && "My brand finally makes sense   Priya S."}
                        </span>
                        <span className="text-zinc-200 font-bold">/</span>
                    </React.Fragment>
                ))}
            </motion.div>
        </motion.div>
    );
};
