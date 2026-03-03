import { motion, useScroll, useTransform } from "framer-motion";

const FinanceBackground = ({ darkMode }) => {
  const { scrollYProgress } = useScroll();

  // Detect mobile (for reducing intensity)
  const isMobile = window.innerWidth < 768;

  // Scroll-based parallax transforms
  const stockScroll = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const barsScroll = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const dollarScroll = useTransform(scrollYProgress, [0, 1], [0, -250]);
  const percentScroll = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const gradientScrollX = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <div
      style={{
        ...styles.container,
        opacity: isMobile ? 0.04 : 0.1,
      }}
    >
      {/* 🌟 Moving Gradient Light */}
      <motion.div
        style={{
          ...styles.gradient,
          x: gradientScrollX,
          background: darkMode
            ? "radial-gradient(circle, rgba(56,189,248,0.35) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(15,23,42,0.15) 0%, transparent 70%)",
        }}
        animate={{ x: [-150, 150, -150] }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 📈 Stock Line */}
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 800 400"
        style={{ ...styles.svg, y: stockScroll }}
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M0 320 L120 260 L250 290 L380 210 L520 230 L680 170 L800 140"
          stroke={darkMode ? "#38bdf8" : "#0f172a"}
          strokeWidth="3"
          fill="transparent"
        />
      </motion.svg>

      {/* 📊 Bar Chart */}
      <motion.svg
        width="200"
        height="150"
        viewBox="0 0 200 150"
        style={{ ...styles.barChart, y: barsScroll }}
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="10" y="60" width="25" height="80" fill={darkMode ? "#38bdf8" : "#0f172a"} />
        <rect x="50" y="40" width="25" height="100" fill={darkMode ? "#22c55e" : "#334155"} />
        <rect x="90" y="70" width="25" height="70" fill={darkMode ? "#facc15" : "#64748b"} />
        <rect x="130" y="30" width="25" height="110" fill={darkMode ? "#38bdf8" : "#0f172a"} />
      </motion.svg>

      {/* 💲 Floating Dollar */}
      <motion.div
        style={{
          ...styles.symbol,
          y: dollarScroll,
          color: darkMode ? "#22c55e" : "#0f172a",
        }}
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        $
      </motion.div>

      {/* 📉 Floating Percent */}
      <motion.div
        style={{
          ...styles.percent,
          y: percentScroll,
          color: darkMode ? "#facc15" : "#0f172a",
        }}
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        %
      </motion.div>
    </div>
  );
};

const styles = {
  container: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 0,
    pointerEvents: "none",
    overflow: "hidden",
  },

  gradient: {
    position: "absolute",
    width: "600px",
    height: "600px",
    top: "20%",
    left: "-200px",
    filter: "blur(120px)",
    zIndex: -1,
  },

  svg: {
    position: "absolute",
    top: "20%",
  },

  barChart: {
    position: "absolute",
    top: "60%",
    left: "55%",
  },

  symbol: {
    position: "absolute",
    top: "65%",
    left: "75%",
    fontSize: "clamp(50px, 8vw, 90px)",
    fontWeight: "700",
  },

  percent: {
    position: "absolute",
    top: "40%",
    left: "15%",
    fontSize: "clamp(45px, 7vw, 80px)",
    fontWeight: "700",
  },
};

export default FinanceBackground;