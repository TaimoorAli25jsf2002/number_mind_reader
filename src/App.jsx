import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import Footer from "./components/Footer";

export default function App() {
  const [step, setStep] = useState(1);
  const [finalNumber, setFinalNumber] = useState("");
  const [originalNumber, setOriginalNumber] = useState(null);
  const [revealing, setRevealing] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleReveal = () => {
    setRevealing(true);
    setTimeout(() => {
      const result = ((Number(finalNumber) + 9) * 5) / 3 - 15;
      setOriginalNumber(result);
      setRevealing(false);
      setStep(4);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 text-white">
      <div className="flex-grow flex items-center justify-center px-4 relative overflow-hidden">
        {showConfetti && <Confetti />}

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl max-w-md w-full text-center border border-white/20"
        >
          <h1 className="text-3xl font-bold mb-6 tracking-wide">🧠 Number Mind Reader</h1>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
              >
                <p className="mb-6 text-lg">Think of any number in your mind but don’t tell me!</p>
                <button
                  onClick={() => setStep(2)}
                  className="bg-purple-600 hover:bg-purple-700 transition px-6 py-3 rounded-xl font-semibold shadow-md"
                >
                  I’m Ready →
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
              >
                <p className="mb-6 text-lg">
                  Now add <span className="font-bold">15</span>, multiply by <span className="font-bold">3</span>,
                  divide by <span className="font-bold">5</span>, and subtract <span className="font-bold">9</span>.
                </p>
                <button
                  onClick={() => setStep(3)}
                  className="bg-indigo-600 hover:bg-indigo-700 transition px-6 py-3 rounded-xl font-semibold shadow-md"
                >
                  Done! I have my final number →
                </button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
              >
                <p className="mb-4 text-lg">Enter your final number below:</p>
                <input
                  type="number"
                  value={finalNumber}
                  onChange={(e) => setFinalNumber(e.target.value)}
                  className="text-black px-4 py-2 rounded-md w-full mb-4 outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter final number..."
                />
                <button
                  onClick={handleReveal}
                  disabled={!finalNumber}
                  className="bg-green-600 hover:bg-green-700 disabled:opacity-40 transition px-6 py-3 rounded-xl font-semibold shadow-md w-full"
                >
                  Reveal My Original Number ⁉
                </button>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
              >
                {revealing ? (
                  <p className="text-lg animate-pulse">Calculating your number... 🧮</p>
                ) : (
                  <>
                    <p className="text-xl mb-4">Your original number was:</p>
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 10 }}
                      className="text-6xl font-extrabold mb-6 text-yellow-300 drop-shadow-lg"
                    >
                      {originalNumber}
                    </motion.div>
                    <button
                      onClick={() => {
                        setStep(1);
                        setFinalNumber("");
                        setOriginalNumber(null);
                      }}
                      className="bg-pink-600 hover:bg-pink-700 transition px-6 py-3 rounded-xl font-semibold shadow-md"
                    >
                      Play Again 🔁
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
