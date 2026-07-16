export default function Experience() {
  const experiences = [
    {
      year: "2024 - Present",
      title: "AI Researcher & NLP Engineer",
      company: "Independent Research",
      description:
        "Conducting research in Natural Language Processing, Sentiment Analysis, Aspect-Based Sentiment Analysis, and Large Language Models.",
    },
    {
      year: "2024",
      title: "Member of BEM Fasilkom",
      company: "Universitas Singaperbangsa Karawang",
      description:
        "Contributed to student activities and academic programs through the Scientific Department.",
    },
    {
      year: "2023 - Present",
      title: "Data Analyst",
      company: "Academic Projects",
      description:
        "Building data-driven solutions using Python, Machine Learning, Data Visualization, and Statistical Analysis.",
    },
  ];

  return (
    <section
      id="experience"
      className="py-32 bg-slate-50"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-16">
          <p className="text-blue-600 font-medium">
            Experience
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Professional Journey
          </h2>
        </div>

        <div className="space-y-8">

          {experiences.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-3xl p-8"
            >
              <div className="flex flex-col lg:flex-row lg:justify-between gap-4">

                <div>
                  <h3 className="text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="text-blue-600 mt-2">
                    {item.company}
                  </p>
                </div>

                <span className="text-slate-500">
                  {item.year}
                </span>

              </div>

              <p className="mt-6 text-slate-600 leading-relaxed">
                {item.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}