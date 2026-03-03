import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const CoCurricular = ({ theme }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <motion.section
        id="cocurricular"
        style={styles.section}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div style={styles.container}>
          <h2 style={{ ...styles.heading, color: theme.accent }}>
            Co-Curricular Activities
          </h2>

          <div style={styles.grid}>

            {/* Creativity Head */}
            <ActivityCard
              theme={theme}
              title="Creativity Head – Globsyn Business School"
              desc="Led the creativity committee during MBA, organizing campus events and engagement initiatives."
              images={[
                "/Images/creative.jpg",
                "/Images/creative2.jpg",
              ]}
              setSelectedImage={setSelectedImage}
            />

            {/* Social Outreach */}
            <ActivityCard
              theme={theme}
              title="Social Outreach & Volunteer Programs"
              desc="Participated in community engagement initiatives supporting underprivileged families."
              images={["/Images/social.jpg"]}
              setSelectedImage={setSelectedImage}
            />

            {/* Volleyball */}
            <ActivityCard
              theme={theme}
              title="Volleyball Tournament – 1st Position"
              desc="Secured first position demonstrating teamwork and discipline."
              images={["/Images/volley.jpg"]}
              setSelectedImage={setSelectedImage}
            />

            {/* Cricket */}
            <ActivityCard
              theme={theme}
              title="Cricket Tournament – 1st Runner-Up"
              desc="Part of the team securing first runner-up position."
              images={["/Images/cricket.jpg"]}
              setSelectedImage={setSelectedImage}
            />

          </div>
        </div>
      </motion.section>

      {/* IMAGE POPUP MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            style={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={selectedImage}
              alt="popup"
              style={styles.popupImage}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />

            <div
              style={styles.closeBtn}
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const ActivityCard = ({ theme, title, desc, images, setSelectedImage }) => {
  return (
    <div
      className="activity-hover"
      style={{
        ...styles.card,
        backgroundColor: theme.cardBg,
        border: `1px solid ${theme.border}`,
        "--accent-color": theme.accent,
      }}
    >
      <div style={styles.content}>
        <h3 style={styles.title}>{title}</h3>
        <p style={styles.desc}>{desc}</p>
      </div>

      <div style={styles.imageGrid}>
        {images.map((img, index) => (
          <div key={index} style={styles.imageWrapper}>
            <img
              src={img}
              alt={title}
              style={styles.image}
              onClick={() => setSelectedImage(img)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  section: {
    padding: "80px 20px",
    display: "flex",
    justifyContent: "center",
  },

  container: {
    width: "100%",
    maxWidth: "1100px",
  },

  heading: {
    fontSize: "clamp(22px, 4vw, 28px)",
    marginBottom: "30px",
    textAlign: "center",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "25px",
  },

  card: {
    borderRadius: "12px",
    overflow: "hidden",
    transition: "all 0.3s ease",
    display: "flex",
    flexDirection: "column",
  },

  content: {
    padding: "18px",
  },

  title: {
    fontSize: "15px",
    marginBottom: "8px",
    fontWeight: "600",
  },

  desc: {
    fontSize: "14px",
    lineHeight: "1.6",
    opacity: 0.85,
  },

  imageGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(0, 1fr))",
    gap: "5px",
  },

  imageWrapper: {
    width: "100%",
    height: "160px",
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    cursor: "pointer",
    transition: "transform 0.4s ease",
  },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.8)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2000,
  },

  popupImage: {
    maxWidth: "80%",
    maxHeight: "80%",
    borderRadius: "10px",
  },

  closeBtn: {
    position: "absolute",
    top: "30px",
    right: "40px",
    fontSize: "28px",
    color: "#fff",
    cursor: "pointer",
  },
};

export default CoCurricular;