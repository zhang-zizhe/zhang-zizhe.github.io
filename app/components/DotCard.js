'use client';

import { motion } from 'framer-motion';

export default function DotCard({ children, className = '', highlight = false, ...props }) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`${highlight ? 'card-dot-bg-selected' : 'card-dot-bg'} absolute -bottom-3 -right-3 h-full w-full`} />
      <div className={`relative ${className}`} {...props}>
        {children}
      </div>
    </motion.div>
  );
}
