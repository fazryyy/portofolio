const publications = [
  {
    year: "2026",
    journal: "TIMES Journal",
    index: "Sinta 3",
    title:
      "Aspect-Based Sentiment Analysis on Pertamina Using IndoBERTweet",
    role: "First Author",
  },
  {
    year: "2025",
    journal: "JOISIE Journal",
    index: "Sinta 4",
    title:
      "Public Sentiment Analysis on Danantara Using Machine Learning",
    role: "First Author",
  },
];

export default function Publications() {
  return (
    <section
      id="publications"
      className="py-32 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16">
          <h2 className="text-5xl font-bold">
            Publications
          </h2>

          <p className="mt-4 text-slate-600">
            Peer-reviewed publications and research contributions.
          </p>
        </div>

        <div className="space-y-8">

          {publications.map((pub) => (
            <div
              key={pub.title}
              className="bg-white border border-slate-200 rounded-3xl p-8"
            >
              <div className="flex flex-wrap items-center gap-4 mb-4">

                <span className="text-blue-600 font-semibold">
                  {pub.year}
                </span>

                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                  {pub.index}
                </span>

              </div>

              <h3 className="text-2xl font-bold">
                {pub.title}
              </h3>

              <p className="text-slate-600 mt-3">
                {pub.journal}
              </p>

              <p className="text-slate-500 mt-1">
                {pub.role}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}