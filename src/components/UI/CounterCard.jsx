import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function CounterCard({ end, suffix = "", label }) {
  const [count, setCount] = useState(0);
  const cardRef = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;

          let start = 0;
          const duration = 1800;
          const increment = end / (duration / 16);

          const timer = setInterval(() => {
            start += increment;

            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [end]);

  return (
    <motion.div
      ref={cardRef}
      whileHover={{
        scale: 1.05,
        y: -8,
      }}
      transition={{ duration: 0.3 }}
      className="bg-slate-800 rounded-2xl p-8 text-center border border-slate-700 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300"
    >
      <h1 className="text-5xl font-bold text-cyan-400">
        {count}
        {suffix}
      </h1>

      <p className="mt-4 text-slate-300 text-lg">
        {label}
      </p>
    </motion.div>
  );
}

export default CounterCard;