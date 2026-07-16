export default function DanantaraPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero */}
      <section className="pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6">

          <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">
            Sinta 4 Publication
          </span>

          <h1 className="text-6xl font-bold mt-8 max-w-4xl">
            Public Sentiment Analysis on Danantara
          </h1>

          <p className="text-xl text-slate-600 mt-8 max-w-3xl">
            Machine learning-based sentiment analysis using
            TF-IDF feature extraction and Support Vector Machine.
          </p>

        </div>
      </section>

      {/* Stats */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-6">

            <div className="border rounded-3xl p-6">
              <p className="text-slate-500">Dataset</p>
              <h3 className="text-2xl font-bold mt-2">
                2,009 Tweets
              </h3>
            </div>

            <div className="border rounded-3xl p-6">
              <p className="text-slate-500">Accuracy</p>
              <h3 className="text-2xl font-bold mt-2">
                98%
              </h3>
            </div>

            <div className="border rounded-3xl p-6">
              <p className="text-slate-500">Method</p>
              <h3 className="text-2xl font-bold mt-2">
                TF-IDF + SVM
              </h3>
            </div>

            <div className="border rounded-3xl p-6">
              <p className="text-slate-500">Publication</p>
              <h3 className="text-2xl font-bold mt-2">
                Sinta 4
              </h3>
            </div>

          </div>

        </div>
      </section>

      {/* Overview */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">

          <h2 className="text-4xl font-bold">
            Project Overview
          </h2>

          <p className="text-lg text-slate-600 mt-8 leading-relaxed">
            This project analyzes public sentiment toward
            Danantara using machine learning techniques.
            Tweets were processed through a complete NLP
            pipeline including preprocessing, TF-IDF feature
            extraction, and sentiment classification using
            Support Vector Machine.
          </p>

        </div>
      </section>

      {/* Workflow */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold mb-16">
            Methodology
          </h2>

          <div className="grid md:grid-cols-5 gap-6">

            {[
              "Data Collection",
              "Preprocessing",
              "TF-IDF",
              "SVM",
              "Evaluation"
            ].map((step) => (
              <div
                key={step}
                className="bg-white border rounded-3xl p-6 text-center"
              >
                {step}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Results */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold mb-12">
            Results
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="border rounded-3xl p-8">
              <h3 className="text-5xl font-bold text-blue-600">
                98%
              </h3>
              <p className="mt-3">
                Accuracy
              </p>
            </div>

            <div className="border rounded-3xl p-8">
              <h3 className="text-5xl font-bold text-blue-600">
                SVM
              </h3>
              <p className="mt-3">
                Classifier
              </p>
            </div>

            <div className="border rounded-3xl p-8">
              <h3 className="text-5xl font-bold text-blue-600">
                TF-IDF
              </h3>
              <p className="mt-3">
                Features
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}