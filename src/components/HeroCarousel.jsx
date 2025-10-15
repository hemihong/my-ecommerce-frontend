import { motion } from "framer-motion";

const slides = [
  {
    id: 1,
    image:
      "https://m.media-amazon.com/images/G/01/digital/video/merch/2024/SuperheroShowcase/AVD_SS_Hero_3000x1200._CB568772197_.jpg",
    caption: "Prime Picks 🎬",
  },
  {
    id: 2,
    image:
      "https://m.media-amazon.com/images/G/01/digital/video/merch/2024/BackToSchool/AVD_BTS_Hero_3000x1200._CB570981731_.jpg",
    caption: "Back to School Essentials 📚",
  },
  {
    id: 3,
    image:
      "https://m.media-amazon.com/images/G/01/digital/video/merch/2024/FallDeals/AVD_FD_Hero_3000x1200._CB573112984_.jpg",
    caption: "Fall Deals 🍁",
  },
];

export default function HeroCarousel() {
  return (
    <section className="relative overflow-hidden h-[300px] md:h-[400px] bg-gradient-to-r from-amber-100 via-white to-blue-100">
      <div className="flex w-[300%] animate-slide">
        {slides.map((s) => (
          <motion.div
            key={s.id}
            className="relative flex-shrink-0 w-full h-full"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 10, repeat: Infinity }}
          >
            <img
              src={s.image}
              alt={s.caption}
              className="object-cover object-center w-full h-full rounded-b-3xl"
            />
            <div className="absolute inset-0 flex items-end justify-center pb-10 bg-black/30">
              <h2 className="text-3xl font-bold text-white md:text-4xl drop-shadow-lg">
                {s.caption}
              </h2>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
