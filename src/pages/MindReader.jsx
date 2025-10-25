import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MindReader() {
  const [step, setStep] = useState(1);
  const [finalNumber, setFinalNumber] = useState("");
  const [revealedNumber, setRevealedNumber] = useState(null);
  const [isRevealing, setIsRevealing] = useState(false);

  // Reverse logic formula:
  const calculateOriginal = (finalNum) => {
    const result = ((Number(finalNum) + 9) * 5) / 3 - 15;
    return Math.round(result * 100) / 100;
  };

  useEffect(() => {
    if (isRevealing) {
      const timer = setTimeout(() => {
        const num = calculateOriginal(finalNumber);
        setRevealedNumber(num);
        setIsRevealing(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isRevealing]);

  const handleNext = () => setStep((prev) => prev + 1);

  const handleReveal = (e) => {
    e.preventDefault();
    if (finalNumber.trim() === "") return;
    setIsRevealing(true);
    setRevealedNumber(null);
    setStep(4);
  };

  // Motion variants for transitions
  const fadeSlide = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl shadow-2xl max-w-md w-full text-center text-white space-y-6 transition-all duration-500">
      <h1 className="text-3xl font-bold text-purple-300 drop-shadow-md">
        🧠 Number Mind Reader
      </h1>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            variants={fadeSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-lg">Think of any number in your mind 🤔</p>
            <button
              onClick={handleNext}
              className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-full shadow-md transition"
            >
              I’ve thought of one
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            variants={fadeSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-lg leading-relaxed">
              Now follow these steps carefully 🧮:
              <br />
              ➕ Add 15
              <br />
              ✖️ Multiply by 3
              <br />
              ➗ Divide by 5
              <br />
              ➖ Subtract 9
            </p>
            <button
              onClick={handleNext}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-full shadow-md transition"
            >
              Done! I have my final number
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.form
            key="step3"
            onSubmit={handleReveal}
            variants={fadeSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-lg">
              Enter the{" "}
              <span className="font-semibold text-purple-400">
                final number
              </span>{" "}
              you got:
            </p>
            <input
              type="number"
              value={finalNumber}
              onChange={(e) => setFinalNumber(e.target.value)}
              className="w-full p-2 rounded-lg text-black focus:ring-2 focus:ring-purple-400 outline-none"
              placeholder="Your final number..."
            />
            <button
              type="submit"
              className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-full shadow-md transition"
            >
              Reveal My Original Number 🪄
            </button>
          </motion.form>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            variants={fadeSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {isRevealing ? (
              <p className="text-xl font-semibold animate-pulse text-yellow-300">
                Reading your mind... 🌀
              </p>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100 }}
                className="text-xl font-semibold text-green-400"
              >
                Your original number was...
                <motion.span
                  className="block text-5xl mt-2 text-white drop-shadow-md"
                  animate={{
                    scale: [1, 1.2, 1],
                    textShadow: [
                      "0px 0px 10px #fff",
                      "0px 0px 20px #00ffcc",
                      "0px 0px 10px #fff",
                    ],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                >
                  {revealedNumber}
                </motion.span>
              </motion.div>
            )}
            {!isRevealing && (
              <button
                onClick={() => {
                  setStep(1);
                  setFinalNumber("");
                  setRevealedNumber(null);
                }}
                className="px-6 py-2 bg-gray-700 hover:bg-gray-800 rounded-full shadow-md transition"
              >
                Play Again 🔁
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
