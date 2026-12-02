import { AnimatePresence, motion } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";

/** Navy + gold curtain that sweeps away on every page change. */
export function PageCurtain() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname} className="pointer-events-none fixed inset-0 z-[100]">
        <motion.div
          className="absolute inset-0 bg-gradient-gold"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
          style={{ originY: 0 }}
        />
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-night"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
          style={{ originY: 0 }}
        >
          <motion.div
            className="flex items-center gap-4 px-6"
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.4 }}
          >
            <img
              src="/nexoys-mark.svg"
              alt=""
              loading="eager"
              decoding="sync"
              className="h-14 w-14 shrink-0 rounded-full object-contain sm:h-16 sm:w-16"
            />
            <img
              src="/nexoys-logo.png"
              alt="Nexoys"
              loading="eager"
              decoding="sync"
              className="h-11 w-auto max-w-[65vw] object-contain sm:h-14"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
