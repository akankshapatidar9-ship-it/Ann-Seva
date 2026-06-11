const cards = [
  { icon: '🍲', title: 'Food Donation', text: 'Help individuals and organizations donate surplus food with confidence and care.' },
  { icon: '🚚', title: 'Food Collection', text: 'Collect excess food safely and efficiently from homes, events, and restaurants.' },
  { icon: '🤝', title: 'Food Distribution', text: 'Deliver food to needy communities with dignity, speed, and transparency.' },
];

export default function MissionSection() {
  return (
    <section className="section container" id="mission">
      <div className="section-heading reveal">
        <p className="eyebrow">Our Mission</p>
        <h2>How we create impact</h2>
        <p>We connect surplus food with those who need it most through safe collection and compassionate distribution.</p>
      </div>
      <div className="grid cards-3 reveal">
        {cards.map((card) => (
          <article className="feature-card" key={card.title}>
            <div className="feature-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
