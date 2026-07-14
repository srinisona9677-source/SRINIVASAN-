import React from "react";
import { motion } from "framer-motion";

export default function SectionHeader({ num, label, side }) {
  return (
    <div className="flex items-center justify-between">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="section-tag"
      >
        <span className="num">{num}</span>
        <span>{label}</span>
      </motion.div>
      {side && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="eyebrow"
        >
          {side}
        </motion.div>
      )}
    </div>
  );
}
