const steps = [
  { number: '1', title: 'Donate Food', text: 'Share surplus meals, groceries, or pantry staples.' },
  { number: '2', title: 'Verification', text: 'Our team checks quality and safe handling for each contribution.' },
  { number: '3', title: 'Collection', text: 'We route donations quickly to community hubs and volunteers.' },
  { number: '4', title: 'Distribution', text: 'Food reaches families, shelters, and those in urgent need.' },
];

export default function StepsSection() {
  return (
    <section className="section container" id="donate">
      <div className="section-heading reveal">
        <p className="eyebrow">How It Works</p>
        <h2>Four simple steps to make a difference</h2>
      </div>
      <div className="steps-grid reveal">
        {steps.map((step) => (
          <article className="step-card" key={step.number}>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
