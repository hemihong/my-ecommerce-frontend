import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    title: "Explore the Latest Tech ⚙️",
    subtitle: "Upgrade your world with cutting-edge gadgets and innovations.",
    image: "https://m.media-amazon.com/images/I/81aY1lxk+gL._SL1500_.jpg",
  },
  {
    id: 2,
    title: "Trendy Fashion Finds 👗",
    subtitle: "Shop stylish outfits and accessories for every occasion.",
    image: "https://m.media-amazon.com/images/I/71oWz0Tg3DL._SL1500_.jpg",
  },
  {
    id: 3,
    title: "Decorate Your Dream Home 🏠",
    subtitle: "Make your living space cozy, smart, and uniquely yours.",
    image: "https://m.media-amazon.com/images/I/71s8OSiUnvL._SL1500_.jpg",
  },
];

export default function HeroCarousel({ onStartShopping }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const current = slides[index];

  return (
    <section className="relative w-full h-[400px] md:h-[520px] overflow-hidden">
      {/* Background Slide */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src={current.image}
            alt={current.title}
            className="object-cover object-center w-full h-full"
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70"></div>

      {/* Text + Button */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
        <motion.h2
          key={current.title}
          className="mb-4 text-3xl font-bold md:text-5xl drop-shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {current.title}
        </motion.h2>
        <motion.p
          className="max-w-2xl mb-6 text-lg text-white/90 md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {current.subtitle}
        </motion.p>
        <motion.button
          onClick={onStartShopping}
          className="px-6 py-3 font-semibold text-white transition bg-blue-600 rounded-full shadow-lg hover:bg-blue-700"
          whileTap={{ scale: 0.95 }}
        >
          Start Shopping
        </motion.button>
      </div>

      {/* Dot Indicators */}
      <div className="absolute flex justify-center w-full gap-2 bottom-5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition ${
              i === index ? "bg-white" : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
