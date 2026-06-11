const testimonials = [
  { name: 'Ayesha K.', text: 'The platform makes it easy to donate and see the impact in real time. It feels meaningful and organized.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80' },
  { name: 'Rahul M.', text: 'I volunteer every week because the process is simple and the community support feels genuine.', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80' },
  { name: 'Nina S.', text: 'This website gives hope to families and helps us reduce waste in a practical and compassionate way.', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80' },
];

export default function TestimonialsSection() {
  return (
    <section className="section container">
      <div className="section-heading reveal">
        <p className="eyebrow">Testimonials</p>
        <h2>What our community says</h2>
      </div>
      <div className="grid cards-3 reveal">
        {testimonials.map((item) => (
          <article className="testimonial-card" key={item.name}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>“{item.text}”</p>
            <div className="stars">★★★★★</div>
          </article>
        ))}
      </div>
    </section>
  );
}
