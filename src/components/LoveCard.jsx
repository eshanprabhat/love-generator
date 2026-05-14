import { motion } from "framer-motion";

const LoveCard = ({ reason }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="
        bg-white/10
        backdrop-blur-lg
        border border-white/20
        text-white
        p-8
        rounded-3xl
        shadow-2xl
        text-center
        max-w-md
      "
    >
      <h2 className="text-2xl font-bold">
        {reason}
      </h2>
    </motion.div>
  );
};

export default LoveCard;