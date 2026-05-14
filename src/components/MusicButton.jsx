import { useRef, useState } from "react";

const MusicButton = () => {

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = async () => {

    if (!audioRef.current) return;

    try {

      if (isPlaying) {
        audioRef.current.pause();
      } else {
        await audioRef.current.play();
      }

      setIsPlaying(!isPlaying);

    } catch (error) {
      console.log("Music playback failed:", error);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
      />

      <button
        onClick={toggleMusic}
        className="
          fixed
          bottom-5
          right-5
          bg-pink-500
          hover:bg-pink-600
          text-white
          w-14
          h-14
          rounded-full
          shadow-2xl
          text-2xl
          flex
          items-center
          justify-center
          transition-all
          duration-300
          hover:scale-110
        "
      >
        {isPlaying ? "⏸️" : "🎵"}
      </button>
    </>
  );
};

export default MusicButton;