import { useState } from "react";

const Contact = ({ theme }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form Submitted (Backend will be connected next)");
  };

  return (
    <section id="contact" style={styles.section}>
      <h2
        style={{
          ...styles.heading,
          color: theme.accent,
        }}
      >
        Contact Me
      </h2>

      <div style={styles.container}>
        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              ...styles.input,
              backgroundColor: theme.cardBg,
              color: theme.text,
              border: `1px solid ${theme.accent}`,
            }}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              ...styles.input,
              backgroundColor: theme.cardBg,
              color: theme.text,
              border: `1px solid ${theme.accent}`,
            }}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            style={{
              ...styles.input,
              backgroundColor: theme.cardBg,
              color: theme.text,
              border: `1px solid ${theme.accent}`,
            }}
          ></textarea>

          <button
            type="submit"
            style={{
              ...styles.button,
              backgroundColor: theme.accent,
              color: theme.background,
            }}
          >
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "100px 10%",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "40px",
    textAlign: "center",
  },
  container: {
    display: "flex",
    justifyContent: "center",
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    border: "none",
    transition: "0.3s ease",
  },
};

export default Contact;