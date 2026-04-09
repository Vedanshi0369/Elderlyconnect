const stats = [
  {
    value: "10,000+",
    label: "Seniors Helped",
  },
  {
    value: "100%",
    label: "Background Verified",
  },
  {
    value: "50,000+",
    label: "Hours of Assistance",
  },
  {
    value: "4.9",
    label: "Average Rating",
  },
];

export function TrustSection() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
              <p className="text-4xl md:text-5xl lg:text-6xl font-serif mb-2">
                {stat.value}
              </p>
              <p className="text-sm uppercase tracking-widest text-primary-foreground/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
