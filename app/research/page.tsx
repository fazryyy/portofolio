import Link from "next/link";

const projects = [
  {
    slug: "pertamina",
    title: "Aspect-Based Sentiment Analysis on Pertamina",
    badge: "Sinta 3 Publication",
    description:
      "ABSA using IndoBERTweet and rule-based aspect extraction.",
  },
  {
    slug: "danantara",
    title: "Public Sentiment Analysis on Danantara",
    badge: "Sinta 4 Publication",
    description:
      "Machine learning sentiment classification using TF-IDF and SVM.",
  },
  {
    slug: "tapera",
    title: "Sentiment Analysis on Tapera Policy",
    badge: "MBKM Final Project",
    description:
      "Transformer-based sentiment classification with LLM-assisted labeling.",
  },
];

export default function ResearchPage() {
  return (
    <main className="min-h-screen pt-40 pb-24">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-6xl font-bold text-slate-900">
          Research Projects
        </h1>

        <p className="mt-6 text-xl text-slate-600 max-w-3xl">
          A collection of research projects in Natural Language
          Processing, Machine Learning, and Data Analytics.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-20">

          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/research/${project.slug}`}
              className="border border-slate-200 rounded-3xl p-8 hover:shadow-xl transition"
            >
              <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">
                {project.badge}
              </span>

              <h2 className="text-2xl font-bold mt-6">
                {project.title}
              </h2>

              <p className="text-slate-600 mt-4">
                {project.description}
              </p>

              <div className="mt-8 text-blue-600 font-semibold">
                View Case Study →
              </div>
            </Link>
          ))}

        </div>

      </div>
    </main>
  );
}