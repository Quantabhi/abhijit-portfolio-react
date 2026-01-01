import { motion } from "motion/react";

export function CustomCursor({ mousePosition, cursorVariant, isDark }) {
  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 rounded-full border pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
          scale: cursorVariant === "hover" ? 1.5 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
        style={{
          borderColor: isDark ? "#ffffff" : "#000000",
        }}
      />

      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
        }}
        transition={{
          type: "spring",
          stiffness: 1000,
          damping: 35,
          mass: 0.2,
        }}
        style={{
          backgroundColor: isDark ? "#ffffff" : "#000000",
        }}
      />
    </>
  );
}
