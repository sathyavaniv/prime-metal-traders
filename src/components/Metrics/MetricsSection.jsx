const MetricsSection = ({ metrics = [] }) => (
  <section className="bg-slate-950 py-16 text-white">
    <div className="container-padding mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center">
          <p className="text-5xl font-extrabold text-orange-400">{metric.value}</p>
          <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-slate-300">{metric.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default MetricsSection;
