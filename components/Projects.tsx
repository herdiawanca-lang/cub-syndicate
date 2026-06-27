"use client";

import Link from "next/link";

const projects = [
  {
    title: "Honda Astrea Star",
    year: "2026",
    category: "Complete Restoration",
    image: "/images/projects/astrea-star.jpg",
    slug: "astrea-star",
  },
  {
    title: "Honda C70",
    year: "2025",
    category: "Complete Restoration",
    image: "/images/projects/c70.jpg",
    slug: "c70",
  },
  {
    title: "Honda Grand",
    year: "2025",
    category: "Engine Rebuild",
    image: "/images/projects/grand.jpg",
    slug: "grand",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#F7F5F2] py-24">
      <div className="mb-12 px-6">
        <p className="text-xs uppercase tracking-[4px] text-gray-500">Featured Projects</p>
        <h2 className="mt-3 text-5xl leading-none">Latest<br />Restoration</h2>
      </div>

      <div className="space-y-20">
        {projects.map((project) => (
          <Link href={`/projects/${project.slug}`} key={project.slug} className="group block">
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="px-6 pt-6">
              <p className="text-sm uppercase tracking-[3px] text-gray-500">{project.year}</p>
              <h3 className="mt-2 text-4xl">{project.title}</h3>
              <p className="mt-3 text-gray-600">{project.category}</p>
              <span className="mt-8 inline-block font-semibold text-[#C8102E]">View Story →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
