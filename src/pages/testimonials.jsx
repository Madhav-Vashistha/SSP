import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Startup Founder",
    role: "AI Startup",
    text: "E-Cell gave us the right mentorship and network to scale.",
  },
  {
    id: 2,
    name: "Entrepreneur",
    role: "Fintech",
    text: "The exposure and guidance were game-changing.",
  },
  {
    id: 3,
    name: "Student Founder",
    role: "EdTech",
    text: "From idea to execution — E-Cell made it possible.",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scroll = window.scrollY;
      const newIndex = Math.min(
        testimonials.length - 1,
        Math.floor(scroll / 500)
      );
      setIndex(newIndex);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className="
        h-[200vh] 
        bg-[#f3f4f6] text-black 
        dark:bg-[#050816] dark:text-white
        transition-colors duration-500
      "
    >
      <div className="sticky top-0 h-screen flex items-center justify-center px-6">

        <motion.div
          key={index}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="
            max-w-2xl w-full p-8 md:p-12 rounded-2xl
            bg-white shadow-lg
            dark:bg-white/10 dark:backdrop-blur-lg dark:border dark:border-white/20
          "
        >
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300">
            “{testimonials[index].text}”
          </p>

          <div className="mt-6">
            <h3 className="text-xl font-semibold">
              {testimonials[index].name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {testimonials[index].role}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Testimonials;