import Link from "next/link";
import { projects } from "../data/project";
import ProjectCard from "./ProjectCard";

export default function FeaturedResearch() {
  const featuredProject = projects[0];

  return (
    <section
      id="research"
      className="py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-16">
          <p className="text-blue-600 font-medium mb-4">
            Research Portfolio
          </p>

          <h2 className="text-5xl font-bold text-slate-900">
            Featured Research
          </h2>

          <p className="mt-6 text-lg text-slate-600 max-w-3xl">
            A collection of research projects focused on
            Natural Language Processing, Sentiment Analysis,
            Machine Learning, and Data Analytics.
          </p>
        </div>

        {/* Featured Project */}
        <div className="border border-slate-200 rounded-[32px] p-10 lg:p-14 hover:shadow-xl transition-all duration-300">

          <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
            {featuredProject.index}
          </span>

          <div className="grid lg:grid-cols-2 gap-12 mt-8">

            {/* LEFT */}
            <div>

              <h3 className="text-4xl font-bold text-slate-900 leading-tight">
                {featuredProject.title}
              </h3>

              <p className="mt-6 text-slate-600 text-lg leading-relaxed">
                {featuredProject.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-8">

                <span className="px-4 py-2 rounded-full bg-slate-100">
                  {featuredProject.dataset}
                </span>

                <span className="px-4 py-2 rounded-full bg-slate-100">
                  {featuredProject.model}
                </span>

                <span className="px-4 py-2 rounded-full bg-slate-100">
                  {featuredProject.publication}
                </span>

                <span className="px-4 py-2 rounded-full bg-slate-100">
                  {featuredProject.year}
                </span>

              </div>

              <div className="flex flex-wrap gap-4 mt-10">

                <Link
                  href={`/research/${featuredProject.slug}`}
                  className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  View Case Study
                </Link>

                <Link
                  href="/research"
                  className="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 transition"
                >
                  All Research
                </Link>

              </div>

            </div>

            {/* RIGHT */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8">

              <h4 className="text-lg font-semibold text-slate-900">
                Project Highlights
              </h4>

              <div className="grid grid-cols-2 gap-4 mt-8">

                <div className="bg-white rounded-2xl border p-6">
                  <h5 className="text-4xl font-bold text-blue-600">
                    7,486
                  </h5>
                  <p className="text-slate-500 mt-2">
                    Tweets
                  </p>
                </div>

                <div className="bg-white rounded-2xl border p-6">
                  <h5 className="text-4xl font-bold text-blue-600">
                    5
                  </h5>
                  <p className="text-slate-500 mt-2">
                    Aspects
                  </p>
                </div>

                <div className="bg-white rounded-2xl border p-6">
                  <h5 className="text-4xl font-bold text-blue-600">
                    NLP
                  </h5>
                  <p className="text-slate-500 mt-2">
                    Research
                  </p>
                </div>

                <div className="bg-white rounded-2xl border p-6">
                  <h5 className="text-4xl font-bold text-blue-600">
                    S3
                  </h5>
                  <p className="text-slate-500 mt-2">
                    Journal
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Other Projects */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">

          {projects.slice(1).map((project) => (
            <ProjectCard
              key={project.slug}
              slug={project.slug}
              title={project.title}
              description={project.description}
              publication={project.publication}
              index={project.index}
            />
          ))}

        </div>

      </div>
    </section>
  );
}