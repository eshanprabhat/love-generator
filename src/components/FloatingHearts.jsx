const hearts = [
  { left: "10%", top: "15%", size: "20px" },
  { left: "25%", top: "40%", size: "28px" },
  { left: "50%", top: "20%", size: "24px" },
  { left: "70%", top: "60%", size: "30px" },
  { left: "85%", top: "25%", size: "22px" },
  { left: "40%", top: "75%", size: "26px" },
  { left: "15%", top: "70%", size: "18px" },
];

const FloatingHearts = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {hearts.map((heart, index) => (
        <div
          key={index}
          className="absolute animate-pulse"
          style={{
            left: heart.left,
            top: heart.top,
            fontSize: heart.size,
          }}
        >
          ❤️
        </div>
      ))}

    </div>
  );
};

export default FloatingHearts;