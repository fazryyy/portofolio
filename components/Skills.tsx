export default function Skills() {
  const skillGroups = [
    {
      title: "Programming",
      skills: [
        "Python",
        "JavaScript",
        "TypeScript",
        "SQL",
      ],
    },

    {
      title: "Data Analytics",
      skills: [
        "Pandas",
        "NumPy",
        "Power BI",
        "Data Visualization",
      ],
    },

    {
      title: "Machine Learning",
      skills: [
        "Scikit-Learn",
        "TensorFlow",
        "PyTorch",
        "Classification",
      ],
    },

    {
      title: "NLP & AI",
      skills: [
        "Transformers",
        "Hugging Face",
        "IndoBERT",
        "LLM",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-16">
          <p className="text-blue-600 font-medium">
            Skills
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Technical Expertise
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="border border-slate-200 rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3 mt-6">

                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-slate-100 rounded-full"
                  >
                    {skill}
                  </span>
                ))}

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}