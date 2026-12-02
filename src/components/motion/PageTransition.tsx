import type * as React from "react";
import { motion } from "framer-motion";

import { useMotionTokens } from "@/lib/motion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const t = useMotionTokens();
  return (
    <motion.div
      initial={t.reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={t.reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
      transition={t.reduced ? { duration: 0 } : { duration: t.durationMd, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

