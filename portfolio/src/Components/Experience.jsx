import React from "react";
import { FaCircle } from "react-icons/fa";
import { assets } from "../assets/assets";
import { FaLocationArrow } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";

const experiences = [
  {
    title: "Full-Stack Developer",
    company: "MatchToCollege Web Pvt. Ltd.",
    website: "https://matchtocollege.com",
    location: "Gurugram, India (On-site)",
    date: "Feb 2026 – Present",
    tech: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Redis", "BullMQ", "RAG", "OpenAI API", "React Native"],
    points: [
      "Developed full-stack web applications using React.js, Next.js, Node.js, Express.js, and MongoDB, with responsive UIs in Tailwind CSS.",
      "Designed scalable REST APIs with secure authentication/authorization and optimized database queries.",
      "Improved API performance using Redis caching, rate limiting, and BullMQ background jobs.",
      "Built AI-powered RAG pipelines using Vector Databases and the OpenAI API.",
      "Developed cross-platform mobile features with React Native and integrated backend REST APIs.",
      "Collaborated via Git, pull requests, code reviews, and agile workflows.",
    ],
  },
  {
    title: "Software Developer",
    company: "Trontek Electronics LTD.",
    location: "Sonipat, India (On-site)",
    date: "Jan 2025 – Jan 2026",
    tech: ["React Native", "MERN Stack", "REST APIs", "Android", "iOS", "State Management"],
    points: [
      "Built cross-platform Android and iOS features with React Native and custom native modules.",
      "Developed responsive MERN applications with REST API integration and clean, maintainable state management.",
      "Delivered production-ready features and bug fixes across Android, iOS, and web, supporting stable releases.",
    ],
  },
  {
    title: "Community Lead & Tech Organizer",
    company: "Developer Student Club CodeX / Developers Group",
    location: "Sonipat, India",
    date: "Jan 2023 – Jan 2025",
    tech: ["Leadership", "Workshops", "Mentorship", "Community Building"],
    points: [
      "Led technical and soft-skills training sessions for 300+ students as Community Lead.",
      "Organized tech meetups, hackathons, and workshops for 500+ developers.",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-black text-white px-6 md:px-12 py-16"
    >
      <h3 className="text-xl text-blue-400 font-semibold uppercase tracking-wide mb-2">
        Professional Journey
      </h3>
      <h2 className="text-3xl md:text-4xl font-bold mb-12">
        Building scalable solutions, one line of code at a time.
      </h2>

      <div className="flex flex-col lg:flex-row gap-10 items-start">
        {/* Left: Image Card */}
        <div className="w-full lg:w-5/12 lg:sticky lg:top-24 flex justify-center">
          <div className="relative w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden border border-gray-700 shadow-2xl group bg-[#0e1320]">
            <img
              src={assets.vish}
              alt="Vishal"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-105"
            />

            {/* Arrow floating on the image */}
            <FaLocationArrow className="absolute bottom-16 left-6 text-white text-lg z-20 bg-blue-600 p-1.5 rounded-full shadow-lg" />

            {/* Name badge */}
            <div className="absolute bottom-6 left-6 bg-blue-600/90 backdrop-blur-md border border-blue-400/30 px-5 py-1.5 rounded-full text-white font-medium text-sm shadow-xl z-10 flex items-center gap-1.5">
              Vishal • Full-Stack Developer
            </div>
          </div>
        </div>

        {/* Right: Detailed Timeline */}
        <div className="bg-[#111111] border border-gray-800 rounded-2xl p-6 md:p-8 w-full lg:w-7/12 space-y-10 relative">
          {/* Vertical blue line */}
          <div className="absolute top-10 left-[35px] md:left-[43px] bottom-10 w-px bg-gradient-to-b from-blue-500 via-blue-500/50 to-transparent z-0" />

          {experiences.map((exp, index) => (
            <div key={index} className="flex items-start gap-4 md:gap-5 relative z-10">
              <div className="flex flex-col items-center pt-1 shrink-0">
                <div className="w-4 h-4 rounded-full bg-blue-500 ring-4 ring-blue-500/20 flex items-center justify-center">
                  <FaCircle className="text-white text-[6px]" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                  <h4 className="text-lg md:text-xl font-bold text-white tracking-tight">
                    {exp.title}
                  </h4>
                  <span className="self-start sm:self-auto text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-950/80 text-blue-400 border border-blue-800/60 whitespace-nowrap">
                    {exp.date}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400 mb-3">
                  {exp.website ? (
                    <a
                      href={exp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-blue-400 hover:text-blue-300 transition-colors group/link"
                      title={`Visit ${exp.company} live website`}
                    >
                      <span className="group-hover/link:underline">{exp.company}</span>
                      <ArrowUpRight size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  ) : (
                    <span className="font-medium text-gray-300">{exp.company}</span>
                  )}
                  {exp.location && (
                    <>
                      <span className="text-gray-600">•</span>
                      <span className="text-gray-500">{exp.location}</span>
                    </>
                  )}
                </div>

                {/* Bullet points */}
                <ul className="space-y-1.5 mb-3 text-xs sm:text-sm text-gray-400">
                  {exp.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-blue-500 mt-1 shrink-0 font-bold">›</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech chips */}
                {exp.tech && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] bg-black/60 text-gray-300 border border-gray-800 px-2 py-0.5 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
