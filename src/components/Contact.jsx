import { useState } from "react";

const Contact = () => {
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
      <h2 style={styles.heading}>Contact Me</h2>

      <div style={styles.container}>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: "100px 10%",
    backgroundColor: "#ffffff",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "40px",
    color: "#0f172a",
    textAlign: "center",
  },
  container: {
    display: "flex",
    justifyContent: "center",
  },
};

export default Contact;
