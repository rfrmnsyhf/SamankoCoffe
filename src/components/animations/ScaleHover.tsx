"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface ScaleHoverProps {
  children: ReactNode;
  className?: string;
  scale?: number;
}

export function ScaleHover({
  children,
  className = "",
  scale = 1.03,
}: ScaleHoverProps) {
  return (
    <motion.div
      whileHover={{ scale }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
