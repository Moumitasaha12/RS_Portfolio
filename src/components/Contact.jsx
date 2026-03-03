import { useState } from "react";

const Contact = ({ theme }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("Failed to send message.");
      }
    } catch (error) {
      setStatus("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <section id="contact" style={styles.section}>
      <div style={styles.container}>
        <h2 style={{ ...styles.heading, color: theme.accent }}>
          Let’s Connect
        </h2>

        <p style={styles.subtitle}>
          Open to discussions, collaborations, and professional opportunities.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            ...styles.form,
            backgroundColor: theme.cardBg,
            border: `1px solid ${theme.border}`,
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            style={styles.textarea}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              backgroundColor: theme.accent,
              color: theme.background,
            }}
          >
            {loading ? "Sending..." : "Drop a Message"}
          </button>

          {status && <p style={styles.status}>{status}</p>}
        </form>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "100px 20px",
    display: "flex",
    justifyContent: "center",
  },

  container: {
    width: "100%",
    maxWidth: "600px",
    textAlign: "center",
  },

  heading: {
    fontSize: "28px",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "14px",
    marginBottom: "30px",
    opacity: 0.7,
  },

  form: {
    padding: "30px",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },

  textarea: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    resize: "none",
  },

  button: {
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    fontWeight: "600",
    cursor: "pointer",
  },

  status: {
    marginTop: "10px",
    fontSize: "14px",
  },
};

export default Contact;