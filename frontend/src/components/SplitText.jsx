import React from "react";
import { motion } from "framer-motion";

/**
 * Word-by-word reveal.
 * By default uses `whileInView` (scroll reveal). Pass `mount` to play on mount
 * (useful for above-the-fold hero text where the element is already visible).
 */
export default function SplitText({
  text,
  className = "",
  wordClassName = "",
  as: Tag = "span",
  stagger = 0.06,
  delay = 0,
  once = true,
  amount = 0.2,
  mount = false,
}) {
  const words = String(text).split(/\s+/);
  return (
    <Tag className={className}>
      {words.map((w, i) => {
        const inView = mount
          ? { animate: { y: 0 } }
          : { whileInView: { y: 0 }, viewport: { once, amount } };
        return (
          <span
            key={`${w}-${i}`}
            className="mask-clip"
            style={{ marginRight: "0.25em" }}
          >
            <motion.span
              initial={{ y: "110%" }}
              {...inView}
              transition={{
                duration: 0.8,
                ease: [0.2, 0.7, 0.2, 1],
                delay: delay + i * stagger,
              }}
              className={`inline-block will-change-transform ${wordClassName}`}
            >
              {w}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

