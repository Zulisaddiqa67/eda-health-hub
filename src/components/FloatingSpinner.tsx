import { motion, useMotionValue, useTransform, useAnimation } from "framer-motion";
import { useState } from "react";

const FloatingSpinner = () => {
  const [isDragging, setIsDragging] = useState(false);
  const rotate = useMotionValue(0);
  const controls = useAnimation();
  const scale = useTransform(rotate, [-360, 0, 360], [1.1, 1, 1.1]);

  return (
    <motion.div
      className="fixed right-4 bottom-28 z-40 cursor-grab active:cursor-grabbing"
      animate={isDragging ? {} : { y: [0, -6, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.1}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        style={{ rotate, scale }}
        whileTap={{ scale: 1.15 }}
        onPan={(_, info) => {
          rotate.set(rotate.get() + info.delta.x * 2);
        }}
        className="w-12 h-12 flex items-center justify-center"
      >
        <svg viewBox="0 0 48 48" className="w-full h-full drop-shadow-lg">
          <path
            d="M24 4 A20 20 0 0 1 24 44"
            fill="hsl(160, 84%, 39%)"
            stroke="hsl(160, 84%, 45%)"
            strokeWidth="1.5"
          />
          <path
            d="M24 4 A20 20 0 0 0 24 44"
            fill="hsl(160, 50%, 90%)"
            stroke="hsl(160, 40%, 85%)"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="24" r="5" fill="hsl(0, 0%, 100%)" stroke="hsl(160, 84%, 39%)" strokeWidth="2" />
          <text x="24" y="26.5" textAnchor="middle" fontSize="5" fontWeight="700" fill="hsl(160, 84%, 39%)">E</text>
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default FloatingSpinner;
