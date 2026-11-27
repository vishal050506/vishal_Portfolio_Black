import React from "react";
import { ArrowUpRight } from "lucide-react";
import { assets } from "../assets/assets";

const AboutMe = () => {
  return (
    <section
      id="about"
      className="w-full bg-black bg-grid-white/[0.06] py-20 px-4 md:px-12 text-white"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* LEFT TEXT SECTION */}
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold">
            More about <em className="italic text-gray-500">myself</em>
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed">
            I'm <strong>Vishal</strong>, a Full-Stack Developer with 2+ years of
            experience building scalable web applications using{" "}
            <span className="text-white font-medium">React.js, Next.js, Node.js, Express.js, and MongoDB</span>.
            Skilled in REST API design, JWT authentication, Redis caching, and
            asynchronous background processing with BullMQ. I also engineer AI-powered
            solutions using{" "}
            <span className="text-white font-medium">RAG pipelines, Vector Databases, and the OpenAI API</span>,
            alongside developing cross-platform mobile applications with React Native.
            Passionate about high performance, clean architecture, and building production-ready software.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 flex-wrap">
            <div className="tag-box" style={{ width: "12rem" }}>
              <div className="tag gap-2">
                {" "}
                <a href="#projects">Explore Projects</a>
                <ArrowUpRight size={18} />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT VIDEO PREVIEW */}
        <div className="flex-1 w-full">
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-gray-700 shadow-xl group">
            <img
              src={assets.prog}
              alt="Preview"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
