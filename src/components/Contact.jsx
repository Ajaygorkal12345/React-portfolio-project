import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <form>
        <input className="con-form-input" type="text" placeholder="Name" required />
        <input className="con-form-input" type="email" placeholder="Email" required />
        <textarea className="con-form-input" placeholder="Message" required></textarea>
        <button type="submit">Send</button>
      </form>
    </section>
  );
};

export default Contact;
