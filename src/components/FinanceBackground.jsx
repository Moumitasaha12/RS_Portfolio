import { motion } from "framer-motion";

const FinanceBackground = ({ theme, darkMode }) => {
  return (
    <div style={styles.container}>
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: darkMode
            ? "radial-gradient(circle at 70% 30%, rgba(56,189,248,0.25), transparent 60%)"
            : "radial-gradient(circle at 70% 30%, rgba(56,189,248,0.1), transparent 60%)",
        }}
      />


      {/* GRID */}
      <div
        style={{
          ...styles.grid,
          backgroundImage: `
            linear-gradient(${theme.text}10 1px, transparent 1px),
            linear-gradient(90deg, ${theme.text}10 1px, transparent 1px)
          `,
        }}
      />

      {/* BAR GRAPH */}
      <div style={styles.bars}>
        {[50, 80, 60, 90, 70].map((h, i) => (
          <motion.div
            key={i}
            style={{
              ...styles.bar,
              backgroundColor: theme.accent,
            }}
            animate={{ height: [`${h - 20}px`, `${h}px`] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse",
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      {/* STOCK LINE */}
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 1000 500"
        style={styles.svg}
      >
        <motion.path
          d="M0 350 L200 300 L400 330 L600 250 L800 270 L1000 200"
          stroke={theme.accent}
          strokeWidth="2"
          fill="transparent"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </motion.svg>

      {/* FLOATING $ */}
      <motion.div
        style={{ ...styles.symbol, color: theme.accent, left: "75%", top: "65%" }}
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        $
      </motion.div>

      {/* FLOATING % */}
      <motion.div
        style={{ ...styles.symbol, color: theme.accent, left: "15%", top: "40%" }}
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      >
        %
      </motion.div>

      {/* PIE CHART */}
      <motion.svg
        viewBox="0 0 100 100"
        style={styles.pie}
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="transparent"
          stroke={theme.text}
          strokeWidth="8"
          opacity="0.2"
        />
        <path
          d="M50 50 L50 10 A40 40 0 0 1 90 50 Z"
          fill={theme.accent}
          opacity="0.4"
        />
      </motion.svg>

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
    opacity: 0.08,
    pointerEvents: "none",
  },

  grid: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundSize: "80px 80px",
  },

  bars: {
    position: "absolute",
    bottom: "10%",
    left: "5%",
    display: "flex",
    gap: "18px",
    alignItems: "flex-end",
  },

  bar: {
    width: "10px",
    borderRadius: "4px",
  },

  svg: {
    position: "absolute",
    top: "25%",
  },

  symbol: {
    position: "absolute",
    fontSize: "80px",
    fontWeight: "bold",
  },

  pie: {
    position: "absolute",
    width: "120px",
    height: "120px",
    right: "10%",
    top: "20%",
  },
};

export default FinanceBackground;