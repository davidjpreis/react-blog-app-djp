import { useState } from "react";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  function submitAction(e) {
    e.preventDefault();
    alert("Contant information submitted. Thank you, " + name + "!");
    setName("");
    setEmail("");
    setMsg("");
  }
  return (
    <div className="contact-page">
      <h2>Your Contact Information:</h2>
      <form onSubmit={submitAction}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <textarea
          placeholder="Your Message"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          required
        ></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default ContactPage;
