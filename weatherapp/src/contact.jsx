export default function Contact() {
  return (
    <main className="content-card contact-page">
      <h1>Contact</h1>
      <p className="contact-intro">
        Want to share suggestions or ask something? Fill out the form below to reach out.
      </p>
      <p id="contact-notice" className="contact-notice" role="status">
       Please note this is a preview-only form. Sending messages is currently disabled.
      </p>
      <div className="contact-form" aria-describedby="contact-notice">
        <label htmlFor="contact-name">Name</label>
        <input id="contact-name" type="text" placeholder="Your name" disabled />

        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          type="email"
          placeholder="you@example.com"
          disabled
        />

        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          rows="4"
          placeholder="Write your message..."
          disabled
        />

        <button type="button" disabled>
          Send message
        </button>
      </div>
    </main>
  );
}