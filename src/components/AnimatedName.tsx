import { motion } from "framer-motion";

const AnimatedName = () => {
  const name = "Hammed Ibrahim";
  const letters = name.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  const child = {
    hidden: {
      opacity: 0,
      y: 10,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.span
      className="relative inline-block"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 via-pink-500 to-blue-800 bg-clip-text text-transparent animate-pulse opacity-30" />
      <motion.span
        className="relative bg-gradient-to-r from-blue-600 via-purple-600 via-pink-500 to-blue-800 bg-clip-text text-transparent bg-[length:200%_100%] animate-gradient-x"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #2563eb, #9333ea, #ec4899, #7c3aed, #2563eb)",
          backgroundSize: "200% 100%",
          animation: "gradient-shift 3s ease-in-out infinite",
        }}
      >
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            variants={child}
            className="inline-block hover:scale-110 transition-transform duration-200"
            whileHover={{
              scale: 1.1,
              textShadow: "0px 0px 8px rgba(147, 51, 234, 0.8)",
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </motion.span>

      <style jsx>{`
        @keyframes gradient-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </motion.span>
  );
};

export default AnimatedName;
