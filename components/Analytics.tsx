const stats = [
  {
    value: "7,486+",
    label: "Tweets Analyzed",
  },
  {
    value: "2",
    label: "Published Journals",
  },
  {
    value: "900+",
    label: "AI Training Hours",
  },
  {
    value: "3.77",
    label: "GPA",
  },
];

export default function Analytics() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-12">
          Analytics Snapshot
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-slate-200 rounded-3xl p-8"
            >
              <h3 className="text-4xl font-bold text-blue-600">
                {item.value}
              </h3>

              <p className="text-slate-600 mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}