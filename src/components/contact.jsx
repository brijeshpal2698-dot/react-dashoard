import React from "react";

function Contact() {
  return (
    <div>
      <h1>Contact Us</h1>
      <p>If you have any questions, feel free to reach out!</p>

      <form className="contact-form">
        <div>
          <label>Name:</label><br />
          <input type="text" placeholder="Enter your name" />
        </div>

        <div>
          <label>Email:</label><br />
          <input type="email" placeholder="Enter your email" />
        </div>

        <div>
          <label>Message:</label><br />
          <textarea placeholder="Write your message"></textarea>
        </div>

        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Contact;
