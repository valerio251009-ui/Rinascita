import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, className = "", y = 40 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionHead = ({ eyebrow, title, text, children }) => (
  <Reveal className="max-w-3xl">
    {eyebrow}
    <h2 className="mt-6 font-serif-d text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-zinc-100">{title}</h2>
    {text && <p className="mt-6 text-base md:text-lg text-zinc-300 leading-relaxed max-w-2xl">{text}</p>}
    {children}
  </Reveal>
);
