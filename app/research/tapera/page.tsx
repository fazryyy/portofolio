export default function TaperaPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-6 py-24">

        <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700">
          Research Project
        </span>

        <h1 className="text-5xl font-bold mt-6">
          Sentiment Analysis on Tapera Policy Using IndoBERT
        </h1>

        <p className="text-slate-500 mt-4">
          Deep Learning • NLP • Public Policy Analysis
        </p>

        {/* Overview */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            Overview
          </h2>

          <p className="mt-6 text-slate-600 leading-relaxed">
            This project analyzes public sentiment toward the
            Tapera (Tabungan Perumahan Rakyat) policy using
            Natural Language Processing and Deep Learning.
            The objective was to understand public perception,
            identify dominant concerns, and evaluate overall
            sentiment trends surrounding the policy discussion
            on social media platforms.
          </p>
        </section>

        {/* Objectives */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            Research Objectives
          </h2>

          <ul className="mt-6 space-y-3 text-slate-600">
            <li>
              • Analyze public opinion regarding Tapera policy.
            </li>

            <li>
              • Identify positive, negative, and neutral sentiments.
            </li>

            <li>
              • Explore key issues discussed by the public.
            </li>

            <li>
              • Provide insights for policymakers.
            </li>
          </ul>
        </section>

        {/* Methodology */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            Methodology
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-8">

            <div className="border rounded-2xl p-6">
              <h3 className="font-bold">
                Data Collection
              </h3>

              <p className="mt-3 text-slate-600">
                Social media discussions related to Tapera policy.
              </p>
            </div>

            <div className="border rounded-2xl p-6">
              <h3 className="font-bold">
                Preprocessing
              </h3>

              <p className="mt-3 text-slate-600">
                Cleaning, normalization, stopword removal,
                and text refinement.
              </p>
            </div>

            <div className="border rounded-2xl p-6">
              <h3 className="font-bold">
                Feature Extraction
              </h3>

              <p className="mt-3 text-slate-600">
                Tokenization and contextual embedding.
              </p>
            </div>

            <div className="border rounded-2xl p-6">
              <h3 className="font-bold">
                Classification
              </h3>

              <p className="mt-3 text-slate-600">
                Sentiment prediction using IndoBERT model.
              </p>
            </div>

          </div>
        </section>

        {/* Tools */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            Technologies Used
          </h2>

          <div className="flex flex-wrap gap-3 mt-6">

            {[
              "Python",
              "Pandas",
              "NumPy",
              "Transformers",
              "PyTorch",
              "IndoBERT",
              "Google Colab",
            ].map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 bg-slate-100 rounded-full"
              >
                {tool}
              </span>
            ))}

          </div>
        </section>

        {/* Results */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            Key Findings
          </h2>

          <div className="mt-8 border rounded-2xl p-8">

            <p className="text-slate-600 leading-relaxed">
              The analysis revealed that public discussions
              around Tapera were dominated by concerns related
              to policy implementation, financial obligations,
              and transparency. Negative sentiment appeared more
              frequently than positive sentiment, indicating
              significant public concern regarding the policy.
            </p>

          </div>
        </section>

        {/* Conclusion */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold">
            Conclusion
          </h2>

          <p className="mt-6 text-slate-600 leading-relaxed">
            Sentiment analysis provides valuable insights into
            public reactions toward government policies. The
            findings can support decision-makers in understanding
            public concerns and improving communication strategies.
          </p>
        </section>

      </div>
    </main>
  );
}