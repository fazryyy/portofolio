import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-white">
      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-sm text-slate-600">
                Available for Research & Data Analytics Opportunities
              </span>
            </div>

            <h1 className="mt-8 text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
              Muhamad Fazri
            </h1>

            <h2 className="mt-4 text-2xl lg:text-3xl font-medium text-blue-600">
              Data Analyst • NLP Engineer • AI Researcher
            </h2>

            <p className="mt-8 text-xl text-slate-600 leading-relaxed max-w-2xl">
              Building AI-powered solutions through Natural Language
              Processing, Machine Learning, and Data Analytics.
              Passionate about transforming unstructured data into
              actionable insights for research and business decision-making.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Link
                href="/research"
                className="px-8 py-4 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition"
              >
                View Research
              </Link>

              <a
                href="/CV_Muhamad_Fazri.pdf"
                target="_blank"
                className="px-8 py-4 border border-slate-300 rounded-2xl hover:bg-slate-50 transition"
              >
                Download CV
              </a>

            </div>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-8 mt-20">

              <div>
                <h3 className="text-4xl font-bold text-slate-900">
                  7,486+
                </h3>

                <p className="mt-2 text-slate-500">
                  Tweets Analyzed
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-slate-900">
                  3+
                </h3>

                <p className="mt-2 text-slate-500">
                  Research Projects
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-slate-900">
                  2+
                </h3>

                <p className="mt-2 text-slate-500">
                  Publications
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className="relative">

            <div className="bg-slate-50 border border-slate-200 rounded-[40px] p-10">

              <div className="flex items-center gap-4">

                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-2xl">
                  MF
                </div>

                <div>
                  <h3 className="font-bold text-xl">
                    Muhamad Fazri
                  </h3>

                  <p className="text-slate-500">
                    AI & NLP Researcher
                  </p>
                </div>

              </div>

              <div className="mt-10 space-y-4">

                <div className="bg-white rounded-2xl border p-5">
                  <p className="text-sm text-slate-500">
                    Research Focus
                  </p>

                  <p className="font-semibold mt-2">
                    NLP, Sentiment Analysis,
                    Large Language Models,
                    Machine Learning
                  </p>
                </div>

                <div className="bg-white rounded-2xl border p-5">
                  <p className="text-sm text-slate-500">
                    Primary Tools
                  </p>

                  <p className="font-semibold mt-2">
                    Python, Pandas, Scikit-Learn,
                    PyTorch, Transformers
                  </p>
                </div>

                <div className="bg-white rounded-2xl border p-5">
                  <p className="text-sm text-slate-500">
                    Latest Research
                  </p>

                  <p className="font-semibold mt-2">
                    Aspect-Based Sentiment Analysis
                    using IndoBERTweet
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}