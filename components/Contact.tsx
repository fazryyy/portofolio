import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 bg-slate-50"
    >
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-bold">
          Let's Work Together
        </h2>

        <p className="mt-6 text-lg text-slate-600">
          Open to opportunities in Data Analytics,
          Machine Learning, NLP, and AI Research.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-12">

          <a
            href="mailto:muhamadfazry758@gmail.com"
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl"
          >
            <FaEnvelope />
            Email
          </a>

          <a
            href="https://github.com/USERNAME"
            target="_blank"
            className="flex items-center gap-2 px-6 py-3 border rounded-xl"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/USERNAME"
            target="_blank"
            className="flex items-center gap-2 px-6 py-3 border rounded-xl"
          >
            <FaLinkedin />
            LinkedIn
          </a>

        </div>

      </div>
    </section>
  );
}