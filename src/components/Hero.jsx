export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="container hero-content reveal">
        <p className="eyebrow">Compassion in Action</p>
        <h1>Feeding The <span>Hungry</span></h1>
        <p className="lead">Together we can eliminate food waste and feed the needy through community-driven sharing, donations, and support.</p>
        <div className="cta-group">
          <a href="#donate" className="btn btn-primary btn-large">Donate Now</a>
          <a href="#contact" className="btn btn-outline btn-large">Request Food</a>
        </div>
      </div>
    </section>
  );
}
