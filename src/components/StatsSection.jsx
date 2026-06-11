const stats = [
  { value: '10,000+', label: 'Meals Served' },
  { value: '500+', label: 'Food Donors' },
  { value: '200+', label: 'Volunteers' },
  { value: '3,000+', label: 'Families Helped' },
];

export default function StatsSection() {
  return (
    <section className="stats container reveal">
      {stats.map((item) => (
        <article className="stat-card" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </article>
      ))}
    </section>
  );
}
