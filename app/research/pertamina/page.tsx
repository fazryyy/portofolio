export default function PertaminaPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* HERO */}
      <section className="pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6">

          <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">
            Sinta 3 Publication
          </span>

          <h1 className="text-6xl font-bold text-slate-900 mt-8 max-w-4xl">
            Aspect-Based Sentiment Analysis on Pertamina
            Using IndoBERTweet
          </h1>

          <p className="text-xl text-slate-600 mt-8 max-w-3xl">
            An NLP research project analyzing public perception
            of Pertamina on Platform X using Aspect-Based
            Sentiment Analysis and IndoBERTweet.
          </p>

        </div>
      </section>

      {/* PROJECT INFO */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-6">

            <div className="border rounded-3xl p-6">
              <p className="text-slate-500">Dataset</p>
              <h3 className="text-2xl font-bold mt-2">
                7,486 Tweets
              </h3>
            </div>

            <div className="border rounded-3xl p-6">
              <p className="text-slate-500">Model</p>
              <h3 className="text-2xl font-bold mt-2">
                IndoBERTweet
              </h3>
            </div>

            <div className="border rounded-3xl p-6">
              <p className="text-slate-500">Aspect</p>
              <h3 className="text-2xl font-bold mt-2">
                5 Categories
              </h3>
            </div>

            <div className="border rounded-3xl p-6">
              <p className="text-slate-500">Publication</p>
              <h3 className="text-2xl font-bold mt-2">
                Sinta 3
              </h3>
            </div>

          </div>

        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">

          <h2 className="text-4xl font-bold">
            Project Overview
          </h2>

          <p className="text-lg text-slate-600 mt-8 leading-relaxed">
            This research aims to analyze public sentiment
            toward Pertamina by identifying sentiment across
            multiple business-related aspects including fuel
            prices, fuel quality, SPBU services, and corporate
            policies. The project combines rule-based aspect
            extraction with IndoBERTweet sentiment
            classification to generate actionable insights.
          </p>

        </div>
      </section>

      {/* DATASET */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold mb-12">
            Dataset
          </h2>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-8 rounded-3xl border">
              <h3 className="text-2xl font-bold">
                Collection Information
              </h3>

              <ul className="mt-6 space-y-4">
                <li>Source : Platform X</li>
                <li>Language : Indonesian</li>
                <li>Period : Sep–Oct 2025</li>
                <li>Records : 7,486 Tweets</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl border">
              <h3 className="text-2xl font-bold">
                Tools
              </h3>

              <ul className="mt-6 space-y-4">
                <li>Tweet Harvest</li>
                <li>Python</li>
                <li>Pandas</li>
                <li>Google Colab</li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* METHODOLOGY */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold mb-16">
            Methodology
          </h2>

          <div className="grid md:grid-cols-5 gap-6">

            {[
              "Data Crawling",
              "Preprocessing",
              "Aspect Extraction",
              "IndoBERTweet",
              "Analysis"
            ].map((step) => (
              <div
                key={step}
                className="border rounded-3xl p-6 text-center"
              >
                {step}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ASPECTS */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold mb-12">
            Extracted Aspects
          </h2>

          <div className="flex flex-wrap gap-4">

            {[
              "Fuel Price",
              "Fuel Quality",
              "SPBU Service",
              "Corporate Policy",
              "General"
            ].map((aspect) => (
              <div
                key={aspect}
                className="px-6 py-4 bg-white border rounded-full"
              >
                {aspect}
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* RESULTS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold mb-12">
            Key Findings
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="border rounded-3xl p-8">
              <h3 className="text-5xl font-bold text-blue-600">
                7,486
              </h3>
              <p className="mt-3">
                Tweets Analyzed
              </p>
            </div>

            <div className="border rounded-3xl p-8">
              <h3 className="text-5xl font-bold text-blue-600">
                5
              </h3>
              <p className="mt-3">
                Business Aspects
              </p>
            </div>

            <div className="border rounded-3xl p-8">
              <h3 className="text-5xl font-bold text-blue-600">
                45.2%
              </h3>
              <p className="mt-3">
                Negative Sentiment
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}