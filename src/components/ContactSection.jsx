export default function ContactSection() {
  return (
    <section className="section container" id="contact">
      <div className="contact-box reveal">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Partner with us</h2>
          <p>Whether you're a donor, volunteer, or local organization, we would love to hear from you.</p>
        </div>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email Address" />
          <textarea rows="4" placeholder="Tell us how you’d like to help"></textarea>
          <button className="btn btn-primary" type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
