import Link from "next/link";

interface ProjectCardProps {
  slug: string;
  title: string;
  description: string;
  publication: string;
  index: string;
}

export default function ProjectCard({
  slug,
  title,
  description,
  publication,
  index,
}: ProjectCardProps) {
  return (
    <Link
      href={`/research/${slug}`}
      className="group block border border-slate-200 rounded-3xl p-8 hover:shadow-xl transition-all"
    >
      <span className="inline-block px-3 py-2 rounded-full bg-blue-100 text-blue-700 text-sm">
        {index}
      </span>

      <h3 className="text-2xl font-bold mt-6 group-hover:text-blue-600 transition">
        {title}
      </h3>

      <p className="text-slate-600 mt-4">
        {description}
      </p>

      <p className="mt-6 text-sm text-slate-500">
        {publication}
      </p>

      <div className="mt-8 text-blue-600 font-semibold">
        View Project →
      </div>
    </Link>
  );
}