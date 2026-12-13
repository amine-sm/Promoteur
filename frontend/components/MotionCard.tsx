"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type MotionCardProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  hoverLift?: boolean;
} & Omit<HTMLMotionProps<"div">, "children">;

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export default function MotionCard({
  children,
  className = "",
  delay = 0,
  direction = "up",
  hoverLift = true,
  ...rest
}: MotionCardProps) {
  const initialOffset =
    direction === "left"
      ? { x: -24, y: 0 }
      : direction === "right"
        ? { x: 24, y: 0 }
        : direction === "up"
          ? { x: 0, y: 24 }
          : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -60px 0px" }}
      transition={{
        duration: 0.65,
        delay: delay / 1000,
        ease: EASE_LUXURY,
      }}
      whileHover={
        hoverLift
          ? {
              y: -6,
              transition: { duration: 0.3, ease: EASE_LUXURY },
            }
          : undefined
      }
      whileTap={
        hoverLift
          ? {
              scale: 0.992,
              transition: { duration: 0.15, ease: EASE_LUXURY },
            }
          : undefined
      }
      className={`group will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}