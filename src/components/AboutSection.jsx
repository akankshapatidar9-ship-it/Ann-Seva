export default function AboutSection() {
  return (
    <section className="section container" id="about">
      <div className="grid two-col reveal">
        <article>
          <p className="eyebrow">About Ann Seva</p>
          <h2>Building a hunger-free community</h2>
          <p>Ann Seva is a platform dedicated to reducing food waste and connecting surplus food providers with people in need. We bring together donors, volunteers, and local communities to make a real difference every day.</p>
          <a href="#mission" className="btn btn-primary">Learn More</a>
        </article>
        <article className="image-card reveal">
          <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80" alt="Volunteer packing food for donation" />
        </article>
      </div>
    </section>
  );
}
