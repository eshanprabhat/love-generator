import { useState } from "react";
import LoveCard from "./components/LoveCard";
import FloatingHearts from "./components/FloatingHearts";
import MusicButton from "./components/MusicButton";
import reasons from "./data/reasons";
import Confetti from "react-confetti";

function App() {

  const [reason, setReason] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [clicks, setClicks] = useState(0);

  const generateReason = () => {

    const random =
      reasons[Math.floor(Math.random() * reasons.length)];

    setReason(random);

    // Special confetti trigger
    if (
      random.includes("favorite") ||
      random.includes("safe place")
    ) {

      setShowConfetti(true);

      setTimeout(() => {
        setShowConfetti(false);
      }, 4000);
    }
  };

  const askNotificationPermission = async () => {

    const permission =
      await Notification.requestPermission();

    if (permission === "granted") {

      new Notification(
        "Daily Love Reminder ❤️",
        {
          body:
            "You are loved more than words can say 💖",
        }
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-black to-pink-800 flex flex-col justify-center items-center relative px-4 overflow-hidden">

      {/* Floating Hearts */}
      <FloatingHearts />

      {/* Confetti */}
      {showConfetti && <Confetti />}

      {/* Music Button */}
      <MusicButton />

      {/* Main Heading */}
      <h1 className="text-5xl md:text-6xl font-bold text-white text-center mb-10 drop-shadow-lg">

        Reasons Why I Love You ❤️

      </h1>

      {/* Love Card */}
      {reason && <LoveCard reason={reason} />}

      {/* Reveal Button */}
      <button
        onClick={() => {
          generateReason();
          setClicks(clicks + 1);
        }}
        className="
          mt-8
          bg-pink-500
          hover:bg-pink-600
          transition-all
          duration-300
          px-8
          py-4
          rounded-full
          text-white
          text-xl
          shadow-2xl
          hover:scale-105
        "
      >
        Reveal Love 💖
      </button>

      {/* Notification Button */}
      <button
        onClick={askNotificationPermission}
        className="
          mt-5
          text-pink-200
          underline
          hover:text-white
          transition
        "
      >
        Enable Daily Love Notifications
      </button>

      {/* Hidden Easter Egg */}
      {
        clicks >= 10 && (
          <div
            className="
              mt-8
              text-pink-300
              text-2xl
              animate-bounce
              text-center
              max-w-xl
            "
          >
            SECRET MESSAGE 💕

            <br />

            You are the best thing that ever happened to me ❤️
          </div>
        )
      }

    </div>
  );
}

export default App;